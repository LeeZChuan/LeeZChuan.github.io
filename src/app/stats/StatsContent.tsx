'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLang } from '@/contexts/LangContext';
import { translations } from '@/lib/i18n';
import { THEME_CHANGE_EVENT, type Theme } from '@/lib/theme';

function ChartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 4v16h16M8 15v-4M13 15V7M18 15V9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DashboardFrame({ src, title, t }: { src: string; title: string; t: (typeof translations)[keyof typeof translations]['stats'] }) {
  const [attempt, setAttempt] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'slow' | 'loaded'>('loading');

  useEffect(() => {
    if (phase !== 'loading') return;

    const timeout = window.setTimeout(() => setPhase('slow'), 15000);
    return () => window.clearTimeout(timeout);
  }, [attempt, phase]);

  function reload() {
    setPhase('loading');
    setAttempt(value => value + 1);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-gray-50/50 px-4 py-3 text-xs leading-5 text-gray-500 sm:px-6 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-white/50">
        <p className="flex items-center gap-2" role="status">
          {phase === 'loading' && <span className="h-3.5 w-3.5 shrink-0 animate-spin rounded-full border border-gray-200 border-t-gray-500 motion-reduce:animate-none dark:border-white/10 dark:border-t-white/60" aria-hidden="true" />}
          {phase === 'loading' ? t.loading : phase === 'slow' ? t.slowLoading : t.embedHint}
        </p>
        <button type="button" onClick={reload} className="inline-flex shrink-0 items-center gap-1.5 rounded-sm transition-colors hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-400 dark:hover:text-white/90">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M20 7v5h-5M20 12a8 8 0 1 0-2.3 5.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t.reload}
        </button>
      </div>
      <div className="min-h-[960px] bg-white dark:bg-[#0f0f0f]" aria-busy={phase === 'loading'}>
        <iframe
          key={attempt}
          src={src}
          title={title}
          loading="eager"
          // A cross-origin load event does not prove the dashboard rendered; keep recovery controls available.
          onLoad={() => setPhase('loaded')}
          className="block h-[1320px] w-full border-0 sm:h-[1100px]"
        />
      </div>
    </div>
  );
}

export default function StatsContent({ shareUrl, darkShareUrl }: { shareUrl: string; darkShareUrl: string }) {
  const { lang } = useLang();
  const t = translations[lang].stats;
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    function syncTheme() {
      setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    }

    syncTheme();
    window.addEventListener(THEME_CHANGE_EVENT, syncTheme);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, syncTheme);
  }, []);

  const activeShareUrl = theme === 'dark' ? darkShareUrl || shareUrl : shareUrl || darkShareUrl;

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-8">
        <h1 className="mb-1 text-xl font-semibold text-gray-900 dark:text-[rgba(255,255,255,0.87)]">{t.title}</h1>
        <p className="text-sm leading-6 text-gray-500 dark:text-[rgba(255,255,255,0.50)]">{t.subtitle}</p>
      </header>

      <section aria-label={t.panelTitle} className="overflow-hidden rounded-xl border border-gray-100 dark:border-white/[0.08]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-4 py-4 sm:px-6 dark:border-white/[0.08]">
          <div className="flex items-center gap-2.5 text-gray-500 dark:text-[rgba(255,255,255,0.50)]">
            <ChartIcon />
            <h2 className="text-sm font-medium text-gray-700 dark:text-[rgba(255,255,255,0.75)]">{t.panelTitle}</h2>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] dark:bg-white/[0.06]">{t.publicPanel}</span>
          </div>
          {activeShareUrl && (
            <a href={activeShareUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-gray-500 transition-colors hover:text-gray-900 dark:text-[rgba(255,255,255,0.50)] dark:hover:text-[rgba(255,255,255,0.87)]">
              {t.openDashboard}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        {activeShareUrl ? (
          theme ? <DashboardFrame key={activeShareUrl} src={activeShareUrl} title={t.frameTitle} t={t} /> : (
            <div className="flex min-h-[320px] items-center justify-center text-sm text-med" role="status">{t.loading}</div>
          )
        ) : (
          <div className="flex min-h-[360px] flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-gray-400 dark:bg-white/[0.04] dark:text-white/30"><ChartIcon /></div>
            <h3 className="mb-2 text-sm font-medium text-gray-700 dark:text-[rgba(255,255,255,0.75)]">{t.emptyTitle}</h3>
            <p className="max-w-sm text-sm leading-6 text-gray-400 dark:text-[rgba(255,255,255,0.38)]">{t.emptyDescription}</p>
            <Link href="/blog" className="mt-6 text-xs text-gray-500 underline decoration-gray-200 underline-offset-4 transition-colors hover:text-gray-900 dark:text-[rgba(255,255,255,0.50)] dark:decoration-white/20 dark:hover:text-[rgba(255,255,255,0.87)]">{t.backToBlog} <span aria-hidden="true">→</span></Link>
          </div>
        )}
      </section>

      <footer className="mt-5 flex flex-wrap justify-between gap-2 text-xs leading-5 text-gray-400 dark:text-[rgba(255,255,255,0.38)]">
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}
