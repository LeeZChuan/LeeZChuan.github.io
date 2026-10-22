import type { Metadata } from 'next';
import { umamiConfig } from '@/lib/analytics';
import { siteConfig } from '@/lib/site';
import StatsContent from './StatsContent';

const description = 'LeeZChuan 博客的公开访问统计，包括近期访问趋势、来源网站和国家分布。';

export const metadata: Metadata = {
  title: '访问统计',
  description,
  alternates: { canonical: '/stats' },
  openGraph: {
    title: `访问统计 — ${siteConfig.name}`,
    description,
    url: '/stats',
    type: 'website',
  },
};

export default function StatsPage() {
  return <StatsContent shareUrl={umamiConfig.shareUrl} darkShareUrl={umamiConfig.darkShareUrl} />;
}
