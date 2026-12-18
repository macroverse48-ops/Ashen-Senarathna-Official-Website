import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_PROFILES, SocialProfile } from '../data/media';

function PlatformIcon({ id }: { id: SocialProfile['id'] }) {
  switch (id) {
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5Zm9.5 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.55-1.5H16.7V4.6c-.3 0-1.3-.13-2.48-.13-2.46 0-4.14 1.5-4.14 4.26v2.17H7.3V14h2.78v8h3.42Z" />
        </svg>
      );
  }
}

export function SocialSection() {
  return (
    <section
      id="social"
      className="scroll-mt-20 relative py-24 sm:py-28 bg-gradient-to-b from-sky-50/70 via-white to-sky-50/80 dark:from-[#050B18] dark:via-[#081329] dark:to-[#050B18] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 reveal-up">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sky-700 dark:text-sky-300 mb-3">
            Official Channels
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            CONNECT WITH ASHEN
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Follow Ashen Senarathna on Social Media.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal-up">
          {SOCIAL_PROFILES.map((profile) => (
            <a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow Ashen Senarathna on ${profile.platform} (${profile.handle})`}
              className="group glass-panel rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 dark:hover:border-sky-400/50 focus-visible:outline-2 focus-visible:outline-sky-500"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white dark:bg-sky-900/40 dark:text-sky-300 dark:group-hover:bg-sky-500 dark:group-hover:text-slate-950 transition-colors duration-200">
                    <PlatformIcon id={profile.id} />
                  </span>
                  <ArrowUpRight
                    className="w-5 h-5 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {profile.platform}
                </h3>
                <p className="text-sm font-medium text-sky-700 dark:text-sky-300 mt-0.5">
                  {profile.handle}
                </p>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {profile.description}
                </p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 group-hover:text-sky-700 dark:text-slate-200 dark:group-hover:text-sky-300 transition-colors">
                <span>Visit Official Profile</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
