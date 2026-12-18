import { BookOpen } from 'lucide-react';
import { WORKBOOK_ASSETS } from '../data/media';

export function WorkbookSection() {
  return (
    <section
      id="workbook"
      className="scroll-mt-20 relative py-24 sm:py-28 bg-white dark:bg-[#071022] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Authentic Book Cover Presentation */}
          <div className="lg:col-span-5 flex items-center justify-center reveal-up">
            <div className="relative w-full max-w-sm rounded-3xl glass-panel p-6 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-sky-200/60 dark:bg-sky-500/15 blur-2xl"
              />
              <img
                src={WORKBOOK_ASSETS.cover}
                alt="ක්‍රියේටර් වැඩපොත – Creator Workbook by Ashen Senarathna cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="relative z-10 w-full h-auto rounded-2xl shadow-2xl object-contain transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Workbook Topics & Overview */}
          <div className="lg:col-span-7 flex flex-col justify-center reveal-up">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-sky-700 dark:text-sky-300 mb-3">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Creator Publication</span>
              </div>

              <img
                src={WORKBOOK_ASSETS.logo}
                alt="ක්‍රියේටර් වැඩපොත – Creator Workbook"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-14 sm:h-16 w-auto object-contain mb-4 dark:brightness-110 dark:bg-white/95 dark:px-3 dark:py-1.5 dark:rounded-xl"
              />

              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                ක්‍රියේටර් වැඩපොත – CREATOR WORKBOOK
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                An official practical guide by Ashen Senarathna focused on social media content creation, creative identity, and sustainable digital opportunities across leading platforms.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {WORKBOOK_ASSETS.topics.map((topic, index) => (
                <div
                  key={topic.id}
                  className="glass-panel rounded-2xl p-4 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs text-sky-700 dark:text-sky-300">
                      0{index + 1}.
                    </span>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {topic.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {topic.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
