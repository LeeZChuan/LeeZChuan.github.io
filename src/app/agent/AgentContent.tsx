'use client';

import { useLang } from '@/contexts/LangContext';
import { translations } from '@/lib/i18n';
import type { AgentContentMap, AgentPpt } from '@/lib/agent';
import AgentDocListSection from './components/AgentDocListSection';
import AgentPptListSection from './components/AgentPptListSection';

interface Props {
  sections: AgentContentMap;
  ppts: AgentPpt[];
}

export default function AgentContent({ sections, ppts }: Props) {
  const { lang } = useLang();
  const t = translations[lang].agent;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-[rgba(255,255,255,0.87)] mb-1">
          {t.title}
        </h1>
        <p className="text-sm text-gray-500 dark:text-[rgba(255,255,255,0.50)]">
          AI Agent Prompts, Skills, and Rules
        </p>
      </div>

      <div className="space-y-10">
        <AgentDocListSection label={t.prompt} docs={sections.prompt} emptyText={t.empty} />
        <AgentDocListSection label={t.skill} docs={sections.skill} emptyText={t.empty} />
        <AgentDocListSection label={t.rules} docs={sections.rules} emptyText={t.empty} />
        <AgentPptListSection label={t.ppt} ppts={ppts} emptyText={t.empty} />
        <AgentDocListSection label={t.links} docs={sections.links} emptyText={t.empty} />
      </div>
    </div>
  );
}
