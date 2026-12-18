import { ArrowUp, Moon, Pause, Play, Sun } from 'lucide-react';

interface FloatingControlsProps {
  isAutoScrolling: boolean;
  onToggleAutoScroll: () => void;
  scrollProgress: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onScrollTop: () => void;
  showScrollTop: boolean;
}

export function FloatingControls({
  isAutoScrolling,
  onToggleAutoScroll,
  scrollProgress,
  theme,
  onToggleTheme,
  onScrollTop,
  showScrollTop,
}: FloatingControlsProps) {
  const progressPct = Math.round(scrollProgress * 100);

  return (
    <>
      {/* Subtle Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-0.5 z-30 bg-sky-100/40 dark:bg-slate-900/40 pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-sky-600 to-cyan-500 dark:from-sky-400 dark:to-cyan-300 transition-[width] duration-100"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Compact Bottom-Right Control Dock (Auto-Scroll, Theme Toggle, Top) */}
      <div
        role="region"
        aria-label="Reading and display controls"
        className="fixed bottom-4 right-4 z-30 flex items-center gap-1.5 px-2 py-1.5 rounded-2xl glass-panel shadow-lg"
      >
        <button
          type="button"
          onClick={onToggleAutoScroll}
          aria-pressed={isAutoScrolling}
          aria-label={isAutoScrolling ? 'Pause Auto Scroll' : 'Resume Auto Scroll'}
          className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-500 ${
            isAutoScrolling
              ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
              : 'text-slate-700 hover:bg-sky-100/70 dark:text-slate-200 dark:hover:bg-sky-900/40'
          }`}
        >
          {isAutoScrolling ? (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pause Auto Scroll</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume Auto Scroll</span>
            </>
          )}
        </button>

        <span
          aria-label="Scroll progress"
          className="hidden sm:inline-block font-mono text-[11px] text-slate-500 dark:text-slate-400 px-1.5 tabular-nums"
        >
          {progressPct}%
        </span>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-slate-700 hover:bg-sky-100/70 dark:text-slate-200 dark:hover:bg-sky-900/40 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-sky-500"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-sky-300" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4 text-sky-700" aria-hidden="true" />
          )}
        </button>

        {showScrollTop && (
          <button
            type="button"
            onClick={onScrollTop}
            aria-label="Back to Top"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-slate-700 hover:bg-sky-100/70 dark:text-slate-200 dark:hover:bg-sky-900/40 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </>
  );
}
