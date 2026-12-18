import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppContactUrl } from '../utils/portfolioLogic';

const WHATSAPP_NUMBER_RAW = '+94772584242';
const WHATSAPP_DISPLAY_NUMBER = '+94 77 258 42 42';
const WHATSAPP_GREETING = 'Hello Ashen! I would like to contact you.';
const WHATSAPP_URL = buildWhatsAppContactUrl(WHATSAPP_NUMBER_RAW, WHATSAPP_GREETING);

export function WhatsAppSection() {
  return (
    <section
      id="whatsapp-contact"
      aria-labelledby="whatsapp-contact-heading"
      className="relative py-16 sm:py-20 bg-gradient-to-b from-white via-sky-50/75 to-sky-50 dark:from-[#071022] dark:via-[#060E1F] dark:to-[#040916] overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Sky Blue & WhatsApp Emerald ambient radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] max-w-[92vw] h-[220px] rounded-full bg-gradient-to-r from-sky-200/40 via-emerald-200/35 to-sky-200/40 dark:from-sky-900/20 dark:via-emerald-700/20 dark:to-sky-900/20 blur-3xl"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal-up">
        <div className="text-center mb-7">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-sky-700 dark:text-sky-300">
            Instant Direct Messaging
          </p>
          <h2
            id="whatsapp-contact-heading"
            className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance"
          >
            Connect Directly on WhatsApp
          </h2>
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="whatsapp-contact-button"
          aria-label={`WhatsApp Ashen on ${WHATSAPP_DISPLAY_NUMBER}`}
          className="group relative flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8 w-full rounded-3xl p-6 sm:p-8 glass-panel border border-emerald-300/60 dark:border-emerald-500/30 bg-gradient-to-br from-white/90 via-sky-50/75 to-emerald-50/85 dark:from-[#0B172E]/88 dark:via-[#081A2C]/85 dark:to-[#072621]/82 shadow-[0_24px_60px_-18px_rgba(16,185,129,0.22)] hover:shadow-[0_28px_70px_-14px_rgba(37,211,102,0.38)] hover:border-emerald-400/80 dark:hover:border-emerald-400/55 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500"
        >
          {/* Subtle top luminous highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
          />

          <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-5 sm:gap-6 min-w-0">
            {/* Floating Glowing WhatsApp Emblem with Subtle Pulse Halo */}
            <div className="relative flex items-center justify-center w-20 h-20 shrink-0 animate-whatsapp-float">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[#25D366]/35 dark:bg-[#25D366]/30 animate-whatsapp-halo"
              />
              <span
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-[#25D366]/30 to-[#128C7E]/25 blur-md group-hover:blur-lg transition-all duration-300"
              />
              <span className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#25D366] via-[#1ebe5d] to-[#128C7E] text-white shadow-[0_12px_28px_-4px_rgba(37,211,102,0.55)] ring-1 ring-white/40 transition-transform duration-300 group-hover:scale-105">
                <svg
                  viewBox="0 0 32 32"
                  className="w-8 h-8 fill-current"
                  aria-hidden="true"
                >
                  <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.588 4.458 1.706 6.4L3.09 29.04l6.8-1.784a12.74 12.74 0 0 0 6.114 1.544h.006c7.056 0 12.796-5.742 12.796-12.8 0-3.42-1.332-6.634-3.75-9.052A12.72 12.72 0 0 0 16.004 3.2Zm7.46 18.18c-.314.886-1.824 1.694-2.52 1.798-.644.096-1.46.136-2.356-.148-.544-.172-1.242-.402-2.138-.788-3.76-1.622-6.216-5.402-6.404-5.652-.188-.25-1.528-2.032-1.528-3.876 0-1.844.966-2.752 1.308-3.128.342-.376.748-.47.998-.47.25 0 .498.002.716.014.23.012.538-.088.842.642.314.752 1.066 2.602 1.16 2.79.094.188.156.408.032.658-.126.25-.188.406-.376.626-.188.22-.396.49-.564.658-.188.188-.384.392-.166.768.22.376.974 1.606 2.092 2.602 1.438 1.282 2.65 1.678 3.026 1.866.376.188.596.156.814-.094.22-.25.938-1.096 1.188-1.472.25-.376.5-.314.844-.188.344.124 2.188 1.032 2.564 1.22.376.188.626.282.718.438.094.156.094.906-.22 1.792Z" />
                </svg>
              </span>
            </div>

            {/* Required Exact Display Copy */}
            <div className="min-w-0">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                👉 WhatsApp Ashen 💬
              </p>
              <p className="mt-1.5 font-mono text-lg sm:text-2xl font-semibold tracking-wide text-emerald-800 dark:text-emerald-300 tabular-nums">
                +94 77 258 42 42
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Start a conversation directly with a pre-filled greeting
              </p>
            </div>
          </div>

          {/* Interactive CTA Pill/Button inside the unified clickable surface */}
          <span className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-[#189d49] via-[#15803d] to-[#0f766e] shadow-lg shadow-emerald-600/25 group-hover:shadow-emerald-500/40 group-hover:scale-[1.03] transition-all duration-200 whitespace-nowrap shrink-0 w-full sm:w-auto">
            <span>Chat on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}
