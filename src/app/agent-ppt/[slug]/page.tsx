import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAgentPpts } from '@/lib/agent';
import PptViewer from './PptViewer';

interface Props {
  params: {
    slug: string;
  };
}

async function findPpt(slug: string) {
  const ppts = await getAgentPpts();
  return ppts.find((ppt) => ppt.slug === decodeURIComponent(slug)) ?? null;
}

export async function generateStaticParams() {
  const ppts = await getAgentPpts();
  return ppts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ppt = await findPpt(params.slug);
  return ppt ? { title: `${ppt.title} · PPT` } : {};
}

export default async function AgentPptPage({ params }: Props) {
  const ppt = await findPpt(params.slug);
  if (!ppt) notFound();

  return <PptViewer title={ppt.title} src={`/agent-ppt/files/${encodeURIComponent(ppt.fileName)}`} />;
}
