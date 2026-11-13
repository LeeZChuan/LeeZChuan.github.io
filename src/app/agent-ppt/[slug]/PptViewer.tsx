'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { PptxViewer } from '@aiden0z/pptx-renderer';
import { useLang } from '@/contexts/LangContext';

interface Props {
  title: string;
  src: string;
}

const CONTROL_BAR_HEIGHT = 48;

const iconProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
} as const;

const navButtonClass =
  'p-2 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white/70';

export default function PptViewer({ title, src }: Props) {
  const { lang } = useLang();
  const stageRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<PptxViewer | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [current, setCurrent] = useState(0);
  const [total, setTotal] = useState(0);
  const [ratio, setRatio] = useState(16 / 9);

  const labels =
    lang === 'zh'
      ? { back: '返回', loading: '加载中…', failed: '加载失败', prev: '上一页', next: '下一页' }
      : { back: 'Back', loading: 'Loading…', failed: 'Failed to load', prev: 'Previous', next: 'Next' };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const controller = new AbortController();
    let viewer: PptxViewer | null = null;

    (async () => {
      try {
        const [renderer, response] = await Promise.all([
          import('@aiden0z/pptx-renderer'),
          fetch(src, { signal: controller.signal }),
        ]);
        if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);

        viewer = await renderer.PptxViewer.open(await response.arrayBuffer(), stage, {
          renderMode: 'slide',
          fitMode: 'contain',
          zipLimits: renderer.RECOMMENDED_ZIP_LIMITS,
          signal: controller.signal,
          onSlideChange: setCurrent,
        });
        viewerRef.current = viewer;
        setTotal(viewer.slideCount);
        setRatio(viewer.slideWidth / viewer.slideHeight);
        setStatus('ready');
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error(error);
        setStatus('error');
      }
    })();

    return () => {
      controller.abort();
      viewer?.destroy();
      viewerRef.current = null;
    };
  }, [src]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const viewer = viewerRef.current;
      if (!viewer || event.metaKey || event.ctrlKey || event.altKey) return;

      let target: number;
      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          target = viewer.currentSlideIndex + 1;
          break;
        case 'ArrowLeft':
        case 'PageUp':
          target = viewer.currentSlideIndex - 1;
          break;
        case 'Home':
          target = 0;
          break;
        case 'End':
          target = viewer.slideCount - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      void viewer.goToSlide(target);
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function step(delta: number) {
    const viewer = viewerRef.current;
    if (viewer) void viewer.goToSlide(viewer.currentSlideIndex + delta);
  }

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-neutral-950 text-white/80">
      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        <div
          ref={stageRef}
          style={{
            aspectRatio: ratio,
            width: `min(100%, calc((100dvh - ${CONTROL_BAR_HEIGHT}px) * ${ratio}))`,
          }}
        />
        {status !== 'ready' && (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-white/60">
            {status === 'error' ? labels.failed : labels.loading}
          </div>
        )}
      </div>

      <div
        className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-t border-white/10 px-4 text-sm"
        style={{ height: CONTROL_BAR_HEIGHT }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/agent"
            className="inline-flex flex-shrink-0 items-center gap-1.5 text-white/60 hover:text-white transition-colors"
          >
            <svg {...iconProps} width={13} height={13}>
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            {labels.back}
          </Link>
          <span className="truncate text-white/40">{title}</span>
        </div>

        {status === 'ready' && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              className={navButtonClass}
              onClick={() => step(-1)}
              disabled={current <= 0}
              aria-label={labels.prev}
            >
              <svg {...iconProps}>
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <span className="min-w-[4.5rem] text-center tabular-nums">
              {current + 1} / {total}
            </span>
            <button
              type="button"
              className={navButtonClass}
              onClick={() => step(1)}
              disabled={current >= total - 1}
              aria-label={labels.next}
            >
              <svg {...iconProps}>
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
