import { useEffect, useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { OFFICIAL_CHANNEL_URL, OFFICIAL_VIDEOS, VideoItem } from '../data/media';
import { filterByCategory } from '../utils/portfolioLogic';

const VIDEO_CATEGORIES = ['All', 'Music Video', 'Podcast & Talk'] as const;

export function VideosSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const visibleVideos = filterByCategory(OFFICIAL_VIDEOS, selectedCategory);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  return (
    <section
      id="videos"
      className="scroll-mt-20 relative py-24 sm:py-28 bg-white dark:bg-[#071022] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-up">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sky-700 dark:text-sky-300 mb-3">
              Official Video Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              WATCH VIDEOS
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
              Explore the Video Collection of Ashen Senarathna.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter videos by category"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-sky-100/70 dark:bg-slate-900/80 border border-sky-200/60 dark:border-sky-800/40 self-start"
          >
            {VIDEO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-500 ${
                    active
                      ? 'bg-white text-sky-800 shadow-sm dark:bg-sky-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Swiper Video Showcase */}
        <div className="reveal-up">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            navigation
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {visibleVideos.map((video) => (
              <SwiperSlide key={video.id}>
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Open video: ${video.title}`}
                  className="group w-full text-left glass-panel rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-sky-500"
                >
                  <div className="relative aspect-video overflow-hidden bg-slate-900">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent flex items-center justify-center"
                    >
                      <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/90 text-sky-700 shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <Play className="w-6 h-6 ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-sky-700 dark:text-sky-300">
                      {video.category} <span aria-hidden="true">·</span> YouTube Official
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900 dark:text-white line-clamp-1">
                      {video.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                      {video.description}
                    </p>
                  </div>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Direct Official Channel Button */}
        <div className="mt-6 flex justify-center reveal-up">
          <a
            href={OFFICIAL_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 shadow-lg shadow-sky-600/20 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <span>VISIT OFFICIAL YOUTUBE CHANNEL</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Video Theater Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-3xl glass-panel bg-white dark:bg-[#081329] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-sky-200/70 dark:border-sky-800/40">
              <div className="min-w-0 pr-4">
                <p className="text-xs font-medium text-sky-700 dark:text-sky-300">
                  {activeVideo.category}
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white truncate">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-slate-600 hover:bg-sky-100 dark:text-slate-300 dark:hover:bg-sky-900/50 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-video bg-slate-950 relative">
              {activeVideo.youtubeVideoId ? (
                <iframe
                  title={activeVideo.title}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeVideoId}?autoplay=1`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={activeVideo.thumbnail}
                    alt={activeVideo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/35 flex flex-col items-center justify-center text-center p-6">
                    <p className="text-sm sm:text-base text-slate-100 max-w-md mb-5">
                      {activeVideo.description}
                    </p>
                    <a
                      href={activeVideo.channelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg transition-colors"
                    >
                      <span>Watch on Official YouTube Channel</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
