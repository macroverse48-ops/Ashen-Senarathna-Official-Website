export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const rounded = Math.floor(seconds);
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0) {
    return 0;
  }
  const ratio = scrollY / maxScroll;
  return Math.max(0, Math.min(1, ratio));
}

export function wrapIndex(currentIndex: number, delta: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  return ((currentIndex + delta) % length + length) % length;
}

export function filterByCategory<T extends { category: string }>(
  items: T[],
  category: string,
): T[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.subject.trim() || input.subject.trim().length < 3) {
    errors.subject = 'Please enter a clear subject.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

const VALID_AUDIO_EXT_PATTERN = /\.(mp3|wav|ogg|m4a|aac|flac|opus|webm)([?#].*)?$/i;
const UPLOAD_AUDIO_EXT_PATTERN = /\.(mp3|wav|ogg|m4a)$/i;
const UPLOAD_AUDIO_MIME_TYPES = new Set([
  'audio/mpeg',
  'audio/mp3',
  'audio/wav',
  'audio/wave',
  'audio/x-wav',
  'audio/ogg',
  'application/ogg',
  'audio/mp4',
  'audio/x-m4a',
  'audio/m4a',
  'audio/aac',
]);

export function isSupportedAudioUploadFile(file: { name: string; type?: string }): boolean {
  const name = (file.name || '').trim();
  if (UPLOAD_AUDIO_EXT_PATTERN.test(name)) {
    return true;
  }
  const mime = (file.type || '').toLowerCase().trim();
  return mime !== '' && UPLOAD_AUDIO_MIME_TYPES.has(mime);
}

export function isValidAudioSource(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('blob:')) return true;
  if (trimmed.startsWith('/') || trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return VALID_AUDIO_EXT_PATTERN.test(trimmed);
  }
  return false;
}

const YOUTUBE_VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

export function isValidYouTubeVideoId(videoId?: string | null): boolean {
  if (!videoId) return false;
  return YOUTUBE_VIDEO_ID_PATTERN.test(videoId.trim());
}

export interface ResolvedTrackAudio {
  trackId: string;
  sourceType: 'audio' | 'youtube' | 'unavailable';
  src: string | null;
  youtubeVideoId: string | null;
  available: boolean;
}

export function resolveTrackAudio(
  track: { id: string; audioUrl?: string | null; youtubeVideoId?: string | null },
  attachedAudioById: Record<string, string>,
): ResolvedTrackAudio {
  const attached = attachedAudioById[track.id];
  if (isValidAudioSource(attached)) {
    return {
      trackId: track.id,
      sourceType: 'audio',
      src: attached,
      youtubeVideoId: null,
      available: true,
    };
  }
  if (isValidAudioSource(track.audioUrl)) {
    return {
      trackId: track.id,
      sourceType: 'audio',
      src: track.audioUrl!.trim(),
      youtubeVideoId: null,
      available: true,
    };
  }
  if (isValidYouTubeVideoId(track.youtubeVideoId)) {
    return {
      trackId: track.id,
      sourceType: 'youtube',
      src: null,
      youtubeVideoId: track.youtubeVideoId!.trim(),
      available: true,
    };
  }
  return {
    trackId: track.id,
    sourceType: 'unavailable',
    src: null,
    youtubeVideoId: null,
    available: false,
  };
}

export function buildWhatsAppContactUrl(phoneNumber: string, greetingMessage?: string): string {
  const digits = phoneNumber.replace(/\D/g, '');
  const baseUrl = `https://wa.me/${digits}`;
  const trimmed = greetingMessage?.trim();
  if (!trimmed) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(trimmed)}`;
}
