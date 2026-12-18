import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Image as ImageIcon, Music2, PlayCircle } from 'lucide-react';
import { HERO_ASSETS } from '../data/media';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imageError, setImageError] = useState(false);

  // Subtle floating sky-blue light particles respecting prefers-reduced-motion
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 137.5) % 100) / 100,
      y: ((i * 73.1) % 100) / 100,
      r: 1.5 + (i % 4) * 0.9,
      vy: 0.00025 + (i % 3) * 0.00012,
      vx: ((i % 2 === 0 ? 1 : -1) * 0.00012),
      alpha: 0.18 + (i % 4) * 0.08,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.classList.contains('dark');
      for (const p of particles) {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -0.02) p.y = 1.02;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x * canvas.width, p.y * canvas.height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(125, 211, 252, ${p.alpha})`
          : `rgba(14, 165, 233, ${p.alpha})`;
        ctx.fill();
      }
      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-24 pb-16 flex items-center overflow-hidden bg-gradient-to-br from-white via-sky-50 to-sky-100/90 dark:from-[#040916] dark:via-[#08152E] dark:to-[#0C2147]"
    >
      {/* Animated Sky-Blue Radial Lighting */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="animate-sky-drift absolute -top-32 -left-24 w-[38rem] h-[38rem] rounded-full bg-sky-300/30 dark:bg-sky-500/15 blur-3xl" />
        <div className="animate-sky-drift absolute bottom-0 right-0 w-[42rem] h-[42rem] rounded-full bg-cyan-200/35 dark:bg-blue-600/15 blur-3xl" />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left py-4">
            <p className="hero-reveal text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-sky-700 dark:text-sky-300 mb-4">
              Official Personal Website
            </p>

            <h1 className="hero-reveal font-display text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.04] max-w-2xl text-balance">
              ASHEN SENARATHNA
            </h1>

            <p className="hero-reveal mt-6 text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Discover the Music, Creativity &amp; Journey of Ashen Senarathna.
            </p>

            {/* Primary CTA + Secondary Glass Actions */}
            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('music')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 shadow-lg shadow-sky-600/20 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                <Music2 className="w-4 h-4" aria-hidden="true" />
                <span>Explore Music</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('videos')}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl text-sm font-semibold glass-panel text-slate-800 dark:text-slate-100 hover:border-sky-400 dark:hover:border-sky-400/50 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-500"
              >
                <PlayCircle className="w-4 h-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>Watch Videos</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl text-sm font-semibold glass-panel text-slate-800 dark:text-slate-100 hover:border-sky-400 dark:hover:border-sky-400/50 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-500"
              >
                <ImageIcon className="w-4 h-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>Explore Gallery</span>
              </button>
            </div>
          </div>

          {/* Right Authentic Portrait Stage */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="hero-portrait relative w-full max-w-md lg:max-w-none lg:h-full min-h-[380px] sm:min-h-[460px] rounded-3xl glass-panel overflow-hidden flex items-end justify-center p-4 pb-0">
              {/* Soft Sky Blue Halo behind Ashen */}
              <div
                aria-hidden="true"
                className="absolute inset-x-8 top-8 bottom-12 rounded-full bg-gradient-to-b from-sky-200/80 via-sky-100/50 to-transparent dark:from-sky-500/25 dark:via-blue-600/15 dark:to-transparent blur-2xl"
              />
              {!imageError ? (
                <img
                  src={HERO_ASSETS.cutoutPortrait}
                  alt="Ashen Senarathna — Official Portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="relative z-10 w-full max-h-[520px] lg:h-full object-contain object-bottom select-none"
                />
              ) : (
                <div className="relative z-10 w-full h-96 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-sky-100 to-white dark:from-slate-800 dark:to-slate-900 rounded-2xl">
                  <span className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    Ashen Senarathna
                  </span>
                  <span className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Artist · Musician · Digital Creator
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            aria-label="Scroll to About Ashen Senarathna"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-medium tracking-widest uppercase text-slate-500 hover:text-sky-700 dark:text-slate-400 dark:hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500 rounded px-3 py-2"
          >
            <span>Scroll</span>
            <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
