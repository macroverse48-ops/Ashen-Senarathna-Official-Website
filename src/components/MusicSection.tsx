import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Loader2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MUSIC_TRACKS } from '../data/media';
import {
  formatAudioTime,
  isSupportedAudioUploadFile,
  resolveTrackAudio,
  wrapIndex,
} from '../utils/portfolioLogic';

interface YTPlayerInstance {
  loadVideoById: (videoId: string) => void;
  cueVideoById: (videoId: string) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      host?: string;
      videoId?: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: (event: { data: number }) => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    const timeoutId = window.setTimeout(() => {
      ytApiPromise = null;
      reject(new Error('YouTube API timed out'));
    }, 10000);

    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeoutId);
      previousCallback?.();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        ytApiPromise = null;
        reject(new Error('YouTube API unavailable'));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        window.clearTimeout(timeoutId);
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API'));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

const VISUALIZER_BAR_COUNT = 32;
const AUDIO_UNAVAILABLE_MSG = 'Audio currently unavailable.';
const ACCEPTED_AUDIO_TYPES =
  '.mp3,.wav,.ogg,.m4a,audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/mp4,audio/x-m4a';

export function MusicSection() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const ytSlotRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const loadedYtIdRef = useRef<string | null>(null);
  const pendingYtActionRef = useRef<{ videoId: string; autoplay: boolean } | null>(null);

  const blobUrlsRef = useRef<Record<string, string>>({});
  const playRequestedRef = useRef(false);
  const durationsRef = useRef<Record<string, number>>({});
  const loadSeqRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [attachedAudioById, setAttachedAudioById] = useState<Record<string, string>>({});
  const [attachedNamesById, setAttachedNamesById] = useState<Record<string, string>>({});
  const [durationsById, setDurationsById] = useState<Record<string, number>>({});

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [ytHasError, setYtHasError] = useState(false);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [visualizerFrame, setVisualizerFrame] = useState(0);

  const activeTrack = MUSIC_TRACKS[activeIndex];
  const resolvedAudio = resolveTrackAudio(activeTrack, attachedAudioById);

  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;
  const activeTrackRef = useRef(activeTrack);
  activeTrackRef.current = activeTrack;
  const attachedAudioRef = useRef(attachedAudioById);
  attachedAudioRef.current = attachedAudioById;
  const resolvedAudioRef = useRef(resolvedAudio);
  resolvedAudioRef.current = resolvedAudio;
  const volumeRef = useRef(volume);
  volumeRef.current = volume;
  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;

  // Revoke any object URLs and destroy YT player on unmount
  useEffect(() => {
    const urls = blobUrlsRef.current;
    const slot = ytSlotRef.current;
    return () => {
      Object.values(urls).forEach((url) => URL.revokeObjectURL(url));
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore destroy race on unmount
        }
        ytPlayerRef.current = null;
        ytReadyRef.current = false;
      }
      slot?.replaceChildren();
    };
  }, []);

  // Sync audio & YouTube player volume/mute state
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = isMuted ? 0 : volume;
      audio.muted = isMuted;
    }
    const ytPlayer = ytPlayerRef.current;
    if (ytPlayer && ytReadyRef.current) {
      try {
        ytPlayer.setVolume(Math.round(volume * 100));
        if (isMuted) {
          ytPlayer.mute();
        } else {
          ytPlayer.unMute();
        }
      } catch {
        // player may still be initializing
      }
    }
  }, [volume, isMuted]);

  // Animate visualizer bars smoothly while playing
  useEffect(() => {
    if (!isPlaying) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setVisualizerFrame((prev) => prev + 1);
    }, 140);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  // Poll live YouTube progress & duration cleanly while streaming a YouTube track
  useEffect(() => {
    if (resolvedAudio.sourceType !== 'youtube' || !isPlaying) return;

    const interval = window.setInterval(() => {
      const ytPlayer = ytPlayerRef.current;
      if (!ytPlayer || !ytReadyRef.current) return;
      try {
        const cur = ytPlayer.getCurrentTime();
        const dur = ytPlayer.getDuration();
        if (Number.isFinite(cur) && cur >= 0) {
          setCurrentTime(cur);
        }
        if (Number.isFinite(dur) && dur > 0) {
          const trackId = activeTrackRef.current.id;
          if (durationsRef.current[trackId] !== dur) {
            durationsRef.current[trackId] = dur;
            setDurationsById((prev) => ({ ...prev, [trackId]: dur }));
          }
          setDuration(dur);
        }
      } catch {
        // ignore transient player polling errors
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [resolvedAudio.sourceType, isPlaying]);

  const ensureYouTubePlayer = useCallback(async (initialVideoId: string, autoplay: boolean) => {
    if (ytPlayerRef.current && ytReadyRef.current) {
      return ytPlayerRef.current;
    }

    pendingYtActionRef.current = { videoId: initialVideoId, autoplay };
    const YT = await loadYouTubeIframeApi();

    if (ytPlayerRef.current) {
      return ytPlayerRef.current;
    }

    const slot = ytSlotRef.current;
    if (!slot) {
      throw new Error('YouTube host container unavailable');
    }

    const mountNode = document.createElement('div');
    mountNode.className = 'w-full h-full';
    slot.replaceChildren(mountNode);

    const player = new YT.Player(mountNode, {
      host: 'https://www.youtube.com',
      videoId: initialVideoId,
      width: '100%',
      height: '100%',
      playerVars: {
        autoplay: autoplay ? 1 : 0,
        playsinline: 1,
        rel: 0,
        modestbranding: 1,
        controls: 1,
        enablejsapi: 1,
        origin: window.location.origin,
      },
      events: {
        onReady: ({ target }) => {
          ytReadyRef.current = true;
          try {
            target.setVolume(Math.round(volumeRef.current * 100));
            if (isMutedRef.current) {
              target.mute();
            } else {
              target.unMute();
            }
          } catch {
            // ignore
          }
          const pending = pendingYtActionRef.current;
          pendingYtActionRef.current = null;
          if (pending && resolvedAudioRef.current.sourceType === 'youtube') {
            loadedYtIdRef.current = pending.videoId;
            if (pending.autoplay) {
              target.loadVideoById(pending.videoId);
            } else {
              target.cueVideoById(pending.videoId);
            }
          }
        },
        onStateChange: ({ data, target }) => {
          if (resolvedAudioRef.current.sourceType !== 'youtube') return;

          const trackId = activeTrackRef.current.id;
          try {
            const loadedDur = target.getDuration();
            if (Number.isFinite(loadedDur) && loadedDur > 0) {
              durationsRef.current[trackId] = loadedDur;
              setDuration(loadedDur);
              setDurationsById((prev) =>
                prev[trackId] === loadedDur ? prev : { ...prev, [trackId]: loadedDur },
              );
            }
          } catch {
            // ignore
          }

          if (data === 1) {
            // PLAYING
            setIsLoading(false);
            setIsPlaying(true);
            setYtHasError(false);
            setPlaybackError(null);
          } else if (data === 3) {
            // BUFFERING
            setIsLoading(true);
            setYtHasError(false);
          } else if (data === 2) {
            // PAUSED
            setIsLoading(false);
            setIsPlaying(false);
          } else if (data === 5) {
            // CUED
            setIsLoading(false);
            setIsPlaying(false);
          } else if (data === 0) {
            // ENDED -> advance to next track cleanly
            const curIdx = activeIndexRef.current;
            const nextIdx = wrapIndex(curIdx, 1, MUSIC_TRACKS.length);
            const nextAudio = resolveTrackAudio(MUSIC_TRACKS[nextIdx], attachedAudioRef.current);
            playRequestedRef.current = nextAudio.available;
            setIsPlaying(false);
            setIsLoading(false);
            setActiveIndex(nextIdx);
          }
        },
        onError: () => {
          if (resolvedAudioRef.current.sourceType !== 'youtube') return;
          setIsLoading(false);
          setIsPlaying(false);
          setYtHasError(true);
          setPlaybackError(AUDIO_UNAVAILABLE_MSG);
        },
      },
    });

    ytPlayerRef.current = player;
    return player;
  }, []);

  // Stop any previous audio/YouTube cleanly whenever track or source changes
  useEffect(() => {
    const audio = audioRef.current;
    const seq = ++loadSeqRef.current;

    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore pause errors when uninitialized
      }
    }

    setCurrentTime(0);
    setDuration(durationsRef.current[activeTrack.id] ?? 0);
    setIsPlaying(false);

    if (!resolvedAudio.available) {
      if (audio?.hasAttribute('src')) {
        audio.removeAttribute('src');
        audio.load();
      }
      setIsLoading(false);
      setPlaybackError(AUDIO_UNAVAILABLE_MSG);
      playRequestedRef.current = false;
      return;
    }

    if (resolvedAudio.sourceType === 'audio' && resolvedAudio.src && audio) {
      setPlaybackError(null);
      audio.src = resolvedAudio.src;
      audio.load();

      if (playRequestedRef.current) {
        playRequestedRef.current = false;
        setIsLoading(true);
        audio
          .play()
          .then(() => {
            if (seq !== loadSeqRef.current) return;
            setIsLoading(false);
            setIsPlaying(true);
          })
          .catch((err: unknown) => {
            if (seq !== loadSeqRef.current) return;
            if (err instanceof DOMException && err.name === 'AbortError') return;
            setIsLoading(false);
            setIsPlaying(false);
            setPlaybackError(AUDIO_UNAVAILABLE_MSG);
          });
      } else {
        setIsLoading(false);
      }
      return;
    }

    if (resolvedAudio.sourceType === 'youtube' && resolvedAudio.youtubeVideoId) {
      if (audio?.hasAttribute('src')) {
        audio.removeAttribute('src');
        audio.load();
      }
      const shouldPlay = playRequestedRef.current;
      playRequestedRef.current = false;
      setYtHasError(false);
      setPlaybackError(null);
      if (shouldPlay) {
        setIsLoading(true);
      } else {
        setIsLoading(false);
      }

      const targetVideoId = resolvedAudio.youtubeVideoId;
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          loadedYtIdRef.current = targetVideoId;
          if (shouldPlay) {
            ytPlayerRef.current.loadVideoById(targetVideoId);
          } else {
            ytPlayerRef.current.cueVideoById(targetVideoId);
          }
        } catch {
          setIsLoading(false);
          setYtHasError(true);
          setPlaybackError(AUDIO_UNAVAILABLE_MSG);
        }
      } else if (shouldPlay) {
        ensureYouTubePlayer(targetVideoId, true).catch(() => {
          if (seq !== loadSeqRef.current) return;
          setIsLoading(false);
          setIsPlaying(false);
          setYtHasError(true);
          setPlaybackError(AUDIO_UNAVAILABLE_MSG);
        });
      }
    }
  }, [
    activeTrack.id,
    resolvedAudio.available,
    resolvedAudio.sourceType,
    resolvedAudio.src,
    resolvedAudio.youtubeVideoId,
    ensureYouTubePlayer,
  ]);

  const togglePlayPause = useCallback(() => {
    if (!resolvedAudio.available) {
      setIsPlaying(false);
      setIsLoading(false);
      setPlaybackError(AUDIO_UNAVAILABLE_MSG);
      return;
    }

    setPlaybackError(null);

    if (resolvedAudio.sourceType === 'youtube' && resolvedAudio.youtubeVideoId) {
      if (isPlaying) {
        try {
          ytPlayerRef.current?.pauseVideo();
        } catch {
          // ignore
        }
        setIsPlaying(false);
        return;
      }

      setYtHasError(false);
      setIsLoading(true);
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          if (loadedYtIdRef.current === resolvedAudio.youtubeVideoId && !ytHasError) {
            ytPlayerRef.current.playVideo();
          } else {
            loadedYtIdRef.current = resolvedAudio.youtubeVideoId;
            ytPlayerRef.current.loadVideoById(resolvedAudio.youtubeVideoId);
          }
        } catch {
          setIsLoading(false);
          setYtHasError(true);
          setPlaybackError(AUDIO_UNAVAILABLE_MSG);
        }
      } else {
        ensureYouTubePlayer(resolvedAudio.youtubeVideoId, true).catch(() => {
          setIsLoading(false);
          setIsPlaying(false);
          setYtHasError(true);
          setPlaybackError(AUDIO_UNAVAILABLE_MSG);
        });
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio || !resolvedAudio.src) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      const currentAttrSrc = audio.getAttribute('src');
      if (currentAttrSrc !== resolvedAudio.src) {
        audio.src = resolvedAudio.src;
        audio.load();
      }
      const seq = ++loadSeqRef.current;
      setIsLoading(true);
      audio
        .play()
        .then(() => {
          if (seq !== loadSeqRef.current) return;
          setIsLoading(false);
          setIsPlaying(true);
        })
        .catch((err: unknown) => {
          if (seq !== loadSeqRef.current) return;
          if (err instanceof DOMException && err.name === 'AbortError') return;
          setIsLoading(false);
          setIsPlaying(false);
          setPlaybackError(AUDIO_UNAVAILABLE_MSG);
        });
    }
  }, [isPlaying, resolvedAudio, ytHasError, ensureYouTubePlayer]);

  const selectTrack = useCallback(
    (index: number) => {
      if (index === activeIndex) {
        togglePlayPause();
        return;
      }

      const targetTrack = MUSIC_TRACKS[index];
      const targetAudio = resolveTrackAudio(targetTrack, attachedAudioById);

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch {
          // ignore
        }
      }
      setIsPlaying(false);
      playRequestedRef.current = targetAudio.available;
      setActiveIndex(index);
    },
    [activeIndex, attachedAudioById, togglePlayPause],
  );

  const handlePrev = useCallback(() => {
    const prevIdx = wrapIndex(activeIndex, -1, MUSIC_TRACKS.length);
    const prevAudio = resolveTrackAudio(MUSIC_TRACKS[prevIdx], attachedAudioById);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
    playRequestedRef.current = isPlaying && prevAudio.available;
    setIsPlaying(false);
    setActiveIndex(prevIdx);
  }, [activeIndex, attachedAudioById, isPlaying]);

  const handleNext = useCallback(() => {
    const nextIdx = wrapIndex(activeIndex, 1, MUSIC_TRACKS.length);
    const nextAudio = resolveTrackAudio(MUSIC_TRACKS[nextIdx], attachedAudioById);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
    playRequestedRef.current = isPlaying && nextAudio.available;
    setIsPlaying(false);
    setActiveIndex(nextIdx);
  }, [activeIndex, attachedAudioById, isPlaying]);

  const handleSeek = (value: number) => {
    if (!resolvedAudio.available || duration <= 0) return;
    if (resolvedAudio.sourceType === 'youtube') {
      if (ytPlayerRef.current && ytReadyRef.current) {
        ytPlayerRef.current.seekTo(value, true);
        setCurrentTime(value);
      }
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setCurrentTime(value);
  };

  const handleCustomAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!isSupportedAudioUploadFile(file)) {
      setPlaybackError('Please select an MP3, WAV, OGG, or M4A audio file.');
      e.target.value = '';
      return;
    }

    const targetId = activeTrack.id;
    const previousBlob = blobUrlsRef.current[targetId];
    if (previousBlob) {
      URL.revokeObjectURL(previousBlob);
    }
    delete durationsRef.current[targetId];
    setDurationsById((prev) => {
      if (!(targetId in prev)) return prev;
      const next = { ...prev };
      delete next[targetId];
      return next;
    });

    const objectUrl = URL.createObjectURL(file);
    blobUrlsRef.current[targetId] = objectUrl;
    playRequestedRef.current = true;

    setAttachedAudioById((prev) => ({ ...prev, [targetId]: objectUrl }));
    setAttachedNamesById((prev) => ({ ...prev, [targetId]: file.name }));
    setPlaybackError(null);
    e.target.value = '';
  };

  const progressRatio = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const statusReleaseNote = attachedNamesById[activeTrack.id]
    ? `Owner Master · ${attachedNamesById[activeTrack.id]}`
    : resolvedAudio.sourceType === 'youtube'
      ? activeTrack.releaseNote
      : resolvedAudio.available
        ? 'Official Master Audio'
        : activeTrack.releaseNote;

  const showYouTubeFrame =
    resolvedAudio.sourceType === 'youtube' &&
    !ytHasError &&
    (isPlaying || isLoading);

  return (
    <section
      id="music"
      className="scroll-mt-20 relative py-24 sm:py-28 bg-gradient-to-b from-sky-50/80 via-white to-sky-50/70 dark:from-[#050B18] dark:via-[#081329] dark:to-[#050B18] transition-colors duration-300"
    >
      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={(e) => {
          if (resolvedAudio.sourceType === 'audio') {
            setCurrentTime(e.currentTarget.currentTime);
          }
        }}
        onLoadedMetadata={(e) => {
          if (resolvedAudio.sourceType !== 'audio') return;
          const loadedDur = e.currentTarget.duration;
          if (Number.isFinite(loadedDur) && loadedDur > 0) {
            durationsRef.current[activeTrack.id] = loadedDur;
            setDuration(loadedDur);
            setDurationsById((prev) => ({
              ...prev,
              [activeTrack.id]: loadedDur,
            }));
          }
        }}
        onDurationChange={(e) => {
          if (resolvedAudio.sourceType !== 'audio') return;
          const loadedDur = e.currentTarget.duration;
          if (Number.isFinite(loadedDur) && loadedDur > 0) {
            durationsRef.current[activeTrack.id] = loadedDur;
            setDuration(loadedDur);
            setDurationsById((prev) => ({
              ...prev,
              [activeTrack.id]: loadedDur,
            }));
          }
        }}
        onWaiting={() => {
          if (resolvedAudio.sourceType === 'audio' && resolvedAudio.available) setIsLoading(true);
        }}
        onLoadedData={() => {
          if (resolvedAudio.sourceType === 'audio') setIsLoading(false);
        }}
        onCanPlay={() => {
          if (resolvedAudio.sourceType === 'audio') setIsLoading(false);
        }}
        onCanPlayThrough={() => {
          if (resolvedAudio.sourceType === 'audio') setIsLoading(false);
        }}
        onPlay={() => {
          if (resolvedAudio.sourceType === 'audio') {
            setIsLoading(false);
            setIsPlaying(true);
          }
        }}
        onPause={() => {
          if (resolvedAudio.sourceType === 'audio') setIsPlaying(false);
        }}
        onEnded={() => {
          if (resolvedAudio.sourceType !== 'audio') return;
          const nextIdx = wrapIndex(activeIndex, 1, MUSIC_TRACKS.length);
          const nextAudio = resolveTrackAudio(MUSIC_TRACKS[nextIdx], attachedAudioById);
          playRequestedRef.current = nextAudio.available;
          setIsPlaying(false);
          setActiveIndex(nextIdx);
        }}
        onError={(e) => {
          if (resolvedAudio.sourceType !== 'audio' || !e.currentTarget.hasAttribute('src')) return;
          setIsLoading(false);
          setIsPlaying(false);
          setDuration(0);
          setPlaybackError(AUDIO_UNAVAILABLE_MSG);
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-up">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sky-700 dark:text-sky-300 mb-3">
              Discography &amp; Audio Experience
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              EXPLORE THE MUSIC
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
              Experience the Music of Ashen Senarathna.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED_AUDIO_TYPES}
              onChange={handleCustomAudioUpload}
              className="hidden"
              aria-label={`Load owner master audio file for ${activeTrack.title}`}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold glass-panel text-slate-700 hover:text-sky-700 dark:text-slate-200 dark:hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-500"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Attach Master Audio</span>
            </button>
          </div>
        </div>

        {/* Active Deck Player */}
        <div
          data-testid="active-music-player"
          data-active-track-id={activeTrack.id}
          data-audio-available={resolvedAudio.available ? 'true' : 'false'}
          data-source-type={resolvedAudio.sourceType}
          data-youtube-id={resolvedAudio.youtubeVideoId ?? ''}
          className="glass-panel rounded-3xl p-6 sm:p-8 mb-10 reveal-up"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Cover Art & Official YouTube Stream Slot */}
            <div className="lg:col-span-4">
              <div className="relative aspect-square max-w-xs mx-auto lg:max-w-none rounded-2xl overflow-hidden shadow-xl bg-sky-100 dark:bg-slate-900">
                <div
                  ref={ytSlotRef}
                  className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${
                    showYouTubeFrame
                      ? 'opacity-100 z-20 pointer-events-auto'
                      : 'opacity-0 z-0 pointer-events-none'
                  }`}
                />
                <img
                  src={activeTrack.cover}
                  alt={`${activeTrack.title} cover artwork`}
                  referrerPolicy="no-referrer"
                  className={`relative z-10 w-full h-full object-cover transition-opacity duration-300 ${
                    showYouTubeFrame ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                />
              </div>
            </div>

            {/* Playback Controls & Visualizer */}
            <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-sky-700 dark:text-sky-300 mb-1">
                    {!resolvedAudio.available
                      ? AUDIO_UNAVAILABLE_MSG
                      : isLoading
                        ? 'Loading Official Audio...'
                        : isPlaying
                          ? 'Now Playing'
                          : 'Ready to Play'}{' '}
                    <span aria-hidden="true">·</span> {statusReleaseNote}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    {activeTrack.title}
                  </h3>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-1">
                    {activeTrack.artist}{' '}
                    {activeTrack.subtitle ? (
                      <>
                        <span aria-hidden="true">·</span> {activeTrack.subtitle}
                      </>
                    ) : null}
                  </p>
                </div>

                <a
                  href={activeTrack.officialUrl || activeTrack.officialChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Official YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Animated Frequency Visualizer */}
              <div
                aria-hidden="true"
                data-testid="music-visualizer"
                data-playing={isPlaying ? 'true' : 'false'}
                className="h-14 flex items-end justify-between gap-1 px-4 py-2.5 rounded-2xl bg-sky-100/60 dark:bg-[#040916]/70 border border-sky-200/70 dark:border-sky-800/40"
              >
                {Array.from({ length: VISUALIZER_BAR_COUNT }).map((_, i) => {
                  const seed = Math.abs(Math.sin((visualizerFrame + i * 1.45) * 0.65));
                  const scaleY = isPlaying ? 0.18 + seed * 0.82 : 0.14 + ((i % 5) * 0.08);
                  return (
                    <span
                      key={i}
                      className="flex-1 max-w-[6px] h-full rounded-[2px] bg-gradient-to-t from-sky-600 to-cyan-400 dark:from-sky-500 dark:to-cyan-300 origin-bottom transition-transform duration-150"
                      style={{ transform: `scaleY(${scaleY.toFixed(2)})` }}
                    />
                  );
                })}
              </div>

              {/* Progress Seek Bar */}
              <div className="space-y-2">
                <div className="relative flex items-center">
                  <input
                    type="range"
                    aria-label="Seek audio position"
                    min={0}
                    max={duration > 0 ? duration : 1}
                    step={0.1}
                    disabled={!resolvedAudio.available || duration <= 0}
                    value={duration > 0 ? Math.min(currentTime, duration) : 0}
                    onChange={(e) => handleSeek(Number(e.target.value))}
                    className="sky-slider w-full rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      background: `linear-gradient(to right, #0284c7 ${progressRatio}%, rgba(148, 163, 184, 0.35) ${progressRatio}%)`,
                      height: '6px',
                    }}
                  />
                </div>
                <div className="flex items-center justify-between font-mono text-xs text-slate-600 dark:text-slate-400">
                  <span data-testid="audio-current-time">{formatAudioTime(currentTime)}</span>
                  <span data-testid="audio-total-time">
                    {duration > 0 ? formatAudioTime(duration) : '--:--'}
                  </span>
                </div>
              </div>

              {playbackError && (
                <p
                  role="alert"
                  data-testid="audio-status-message"
                  className="text-xs font-medium text-amber-700 dark:text-amber-300"
                >
                  {playbackError}{' '}
                  <a
                    href={activeTrack.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-sky-700 dark:hover:text-sky-300"
                  >
                    Listen on Official YouTube
                  </a>
                </p>
              )}

              {/* Transport & Volume Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous track"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl glass-panel text-slate-700 hover:text-sky-700 dark:text-slate-200 dark:hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500"
                  >
                    <SkipBack className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={togglePlayPause}
                    aria-busy={isLoading}
                    aria-label={
                      isLoading
                        ? `Loading ${activeTrack.title}`
                        : isPlaying
                          ? `Pause ${activeTrack.title}`
                          : `Play ${activeTrack.title}`
                    }
                    className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 shadow-lg shadow-sky-600/25 transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    ) : isPlaying ? (
                      <Pause className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next track"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl glass-panel text-slate-700 hover:text-sky-700 dark:text-slate-200 dark:hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500"
                  >
                    <SkipForward className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Volume Control */}
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                  <input
                    type="range"
                    aria-label="Volume control"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      const nextVol = Number(e.target.value);
                      setVolume(nextVol);
                      if (nextVol > 0 && isMuted) setIsMuted(false);
                    }}
                    className="sky-slider w-24 sm:w-28 rounded-full"
                    style={{
                      background: `linear-gradient(to right, #0284c7 ${(isMuted ? 0 : volume) * 100}%, rgba(148, 163, 184, 0.35) ${(isMuted ? 0 : volume) * 100}%)`,
                      height: '6px',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Track Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal-up">
          {MUSIC_TRACKS.map((track, idx) => {
            const isCurrent = idx === activeIndex;
            const trackAudio = resolveTrackAudio(track, attachedAudioById);
            const isTrackPlaying = isCurrent && isPlaying;
            const trackDuration = durationsById[track.id];

            return (
              <div
                key={track.id}
                data-testid={`track-card-${track.id}`}
                className={`glass-panel rounded-2xl p-4 flex items-center gap-4 transition-all duration-200 ${
                  isCurrent
                    ? 'ring-2 ring-sky-500 dark:ring-sky-400'
                    : 'hover:-translate-y-0.5'
                }`}
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-sky-100 dark:bg-slate-900">
                  <img
                    src={track.cover}
                    alt={`${track.title} artwork`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white leading-snug line-clamp-2">
                    {track.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 truncate mt-0.5">
                    {track.artist}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {trackDuration
                      ? formatAudioTime(trackDuration)
                      : trackAudio.sourceType === 'audio'
                        ? 'Audio Ready'
                        : trackAudio.sourceType === 'youtube'
                          ? 'Official YouTube'
                          : 'Audio currently unavailable'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => selectTrack(idx)}
                  aria-label={
                    isTrackPlaying ? `Pause ${track.title}` : `Play ${track.title}`
                  }
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-xl shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500 ${
                    isTrackPlaying
                      ? 'bg-sky-600 text-white dark:bg-sky-400 dark:text-slate-950'
                      : 'bg-sky-100/80 text-sky-700 hover:bg-sky-600 hover:text-white dark:bg-sky-900/40 dark:text-sky-300 dark:hover:bg-sky-500 dark:hover:text-slate-950'
                  }`}
                >
                  {isTrackPlaying ? (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
