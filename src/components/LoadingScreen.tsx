import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (params.get('autostart') === '1' || reducedMotion) {
      onComplete();
      return;
    }

    const fadeTimer = window.setTimeout(() => setFading(true), 520);
    const doneTimer = window.setTimeout(() => onComplete(), 820);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading Ashen Senarathna Official Website"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-white via-sky-50 to-sky-100 dark:from-[#040814] dark:via-[#071126] dark:to-[#0b1b3a] transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center px-6">
        <p className="text-xs tracking-[0.28em] uppercase text-sky-700 dark:text-sky-300 mb-3">
          Official Personal Website
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
          ASHEN SENARATHNA
        </h2>
        <div className="mt-6 w-48 h-1 rounded-full bg-sky-200/70 dark:bg-sky-900/60 overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-sky-400 via-sky-600 to-sky-400 dark:from-sky-400 dark:via-cyan-300 dark:to-sky-500 origin-left animate-[pulse_0.8s_ease-in-out_infinite]" />
        </div>
        <button
          type="button"
          onClick={onComplete}
          className="mt-6 text-xs font-medium text-slate-500 hover:text-sky-700 dark:text-slate-400 dark:hover:text-sky-300 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500 rounded px-3 py-1.5"
        >
          Enter Website
        </button>
      </div>
    </div>
  );
}
