import { useState } from 'react';
import { ABOUT_CONTENT, HERO_ASSETS } from '../data/media';

export function AboutSection() {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const markError = (key: string) =>
    setImgErrors((prev) => ({ ...prev, [key]: true }));

  return (
    <section
      id="about"
      className="scroll-mt-20 relative py-24 sm:py-28 bg-white dark:bg-[#071022] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14 reveal-up">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sky-700 dark:text-sky-300 mb-3">
            Biography &amp; Creative Focus
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            ABOUT ASHEN SENARATHNA
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            The Person Behind the Music and Creativity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Authentic Photographic Composition */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 reveal-up">
            <div className="col-span-2 rounded-2xl overflow-hidden glass-panel aspect-[4/3]">
              {!imgErrors.primary ? (
                <img
                  src={HERO_ASSETS.secondaryPortrait}
                  alt="Ashen Senarathna portrait in light overshirt"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => markError('primary')}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-sky-100 to-sky-50 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center p-6 text-sm text-slate-600 dark:text-slate-300">
                  Ashen Senarathna Portrait
                </div>
              )}
            </div>

            <div className="rounded-2xl overflow-hidden glass-panel aspect-square">
              {!imgErrors.mic ? (
                <img
                  src={HERO_ASSETS.studioMicPortrait}
                  alt="Ashen Senarathna speaking at a studio microphone"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => markError('mic')}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full bg-sky-50 dark:bg-slate-800" />
              )}
            </div>

            <div className="rounded-2xl overflow-hidden glass-panel aspect-square">
              {!imgErrors.camera ? (
                <img
                  src={HERO_ASSETS.cameraPortrait}
                  alt="Ashen Senarathna holding a cinema camera rig"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => markError('camera')}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full bg-sky-50 dark:bg-slate-800" />
              )}
            </div>
          </div>

          {/* Right Column: Narrative & Creative Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 reveal-up">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
                Artist, Musician &amp; Digital Creator
              </h3>
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {ABOUT_CONTENT.intro}
              </p>
              <div className="pt-4 border-t border-sky-200/70 dark:border-sky-800/40">
                <p className="text-xs font-semibold tracking-wider uppercase text-sky-700 dark:text-sky-300 mb-2">
                  Official Biography Slot
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {ABOUT_CONTENT.journeyNote}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ABOUT_CONTENT.pillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="glass-panel rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs text-sky-700 dark:text-sky-300">
                      0{index + 1}.
                    </span>
                    <h4 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pillar.detail}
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
