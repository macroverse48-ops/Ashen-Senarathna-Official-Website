import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/media';
import { filterByCategory, wrapIndex } from '../utils/portfolioLogic';

const GALLERY_CATEGORIES = [
  'All',
  'Portraits',
  'Podcast & Studio',
  'Music & Artwork',
] as const;

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = filterByCategory(GALLERY_PHOTOS, selectedCategory);
  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : wrapIndex(prev, 1, visiblePhotos.length),
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : wrapIndex(prev, -1, visiblePhotos.length),
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  return (
    <section
      id="gallery"
      className="scroll-mt-20 relative py-24 sm:py-28 bg-gradient-to-b from-sky-50/70 via-white to-sky-50/70 dark:from-[#050B18] dark:via-[#081329] dark:to-[#050B18] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-up">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sky-700 dark:text-sky-300 mb-3">
              Curated Photography
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              PHOTO GALLERY
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
              Moments, Memories &amp; Creativity.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter photo gallery"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-sky-100/70 dark:bg-slate-900/80 border border-sky-200/60 dark:border-sky-800/40 self-start"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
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

        {/* Responsive Photo Bento / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal-up">
          {visiblePhotos.map((photo, idx) => {
            const isFeatured = idx === 0 && selectedCategory === 'All';
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View photo: ${photo.title}`}
                className={`group relative rounded-2xl overflow-hidden glass-panel text-left focus-visible:outline-2 focus-visible:outline-sky-500 ${
                  isFeatured ? 'sm:col-span-2 sm:row-span-2 aspect-square' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4"
                >
                  <div className="flex justify-end">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-slate-900 shadow">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-sky-200">{photo.category}</p>
                    <p className="font-display text-sm font-semibold text-white">
                      {photo.title}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Viewer */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-950/90 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="w-full flex items-center justify-between text-white mb-4">
              <div>
                <p className="text-xs text-sky-300">
                  {activePhoto.category} <span aria-hidden="true">·</span>{' '}
                  <span className="font-mono">
                    {lightboxIndex + 1} / {visiblePhotos.length}
                  </span>
                </p>
                <h3 className="font-display text-lg font-semibold">{activePhoto.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo lightbox"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Display */}
            <div className="relative w-full max-h-[72vh] rounded-2xl overflow-hidden bg-slate-900 flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>

            {/* Prev / Next Navigation */}
            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : wrapIndex(prev, -1, visiblePhotos.length),
                  )
                }
                aria-label="Previous photo"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : wrapIndex(prev, 1, visiblePhotos.length),
                  )
                }
                aria-label="Next photo"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
