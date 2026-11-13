'use client';

import Link from 'next/link';
import type { AgentPpt } from '@/lib/agent';

interface Props {
  label: string;
  ppts: AgentPpt[];
  emptyText: string;
}

export default function AgentPptListSection({ label, ppts, emptyText }: Props) {
  return (
    <section>
      <h2 className="text-base font-semibold text-gray-900 dark:text-[rgba(255,255,255,0.87)] mb-3">
        {label}
      </h2>

      {ppts.length === 0 ? (
        <div className="text-sm text-gray-500 dark:text-[rgba(255,255,255,0.50)] py-2">
          {emptyText}
        </div>
      ) : (
        <ul className="rounded-xl border border-gray-100 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] divide-y divide-gray-100 dark:divide-white/[0.08]">
          {ppts.map((ppt) => (
            <li key={ppt.slug}>
              <Link
                href={`/agent-ppt/${encodeURIComponent(ppt.slug)}`}
                target="_blank"
                className="block w-full text-left px-4 py-3 transition-colors hover:bg-gray-50 dark:hover:bg-white/[0.04]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-medium text-gray-800 dark:text-[rgba(255,255,255,0.85)]">
                    {ppt.title}
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="flex-shrink-0 text-gray-400 dark:text-[rgba(255,255,255,0.45)]"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </div>
                <div className="text-xs text-gray-400 dark:text-[rgba(255,255,255,0.45)] mt-1">
                  ppt/{ppt.fileName}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
