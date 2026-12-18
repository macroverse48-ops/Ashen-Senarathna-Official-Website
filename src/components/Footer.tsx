import { ArrowUp } from 'lucide-react';
import { SOCIAL_PROFILES } from '../data/media';
import { NAV_ITEMS } from './Navbar';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onScrollTop: () => void;
}

export function Footer({ onNavigate, onScrollTop }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      id="site-footer"
      className="relative bg-gradient-to-b from-sky-50 to-sky-100/90 dark:from-[#040916] dark:to-[#02050E] border-t border-sky-200/70 dark:border-sky-900/50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-sky-200/70 dark:border-sky-800/40">
          {/* Brand Block */}
          <div className="md:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              ASHEN SENARATHNA
            </h2>
            <p className="mt-1 text-xs font-semibold tracking-[0.22em] uppercase text-sky-700 dark:text-sky-300">
              OFFICIAL PERSONAL WEBSITE
            </p>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              Discover the Music, Creativity &amp; Journey of Ashen Senarathna.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-3">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-sm text-slate-700 hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-300 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Socials & Back to Top */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end gap-4">
            <div className="w-full md:text-right">
              <p className="text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-3">
                Official Social Media
              </p>
              <div className="flex flex-wrap md:justify-end gap-3">
                {SOCIAL_PROFILES.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-slate-700 hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-300 transition-colors"
                  >
                    {s.platform}
                  </a>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onScrollTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold glass-panel text-slate-700 hover:text-sky-700 dark:text-slate-200 dark:hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Developer Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            © {year} Ashen Senarathna. All Rights Reserved.
          </p>

          <div className="text-xs text-slate-600 dark:text-slate-400">
            <span className="tracking-wider uppercase text-[11px] text-slate-500 dark:text-slate-400">
              WEBSITE DESIGNED &amp; DEVELOPED BY{' '}
            </span>
            <span className="font-display font-semibold text-slate-900 dark:text-sky-300">
              RUSIRU CREATIVES – RUSIRU THANUJA
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
