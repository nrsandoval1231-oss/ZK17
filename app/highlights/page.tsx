import type { Metadata } from 'next';
import SeasonVideoPage from '@/components/season-video-page';

export const metadata: Metadata = {
  title: '2026 QB Recruiting Highlights | Zephyr Kreye — ZK17',
  alternates: { canonical: '/highlights/' },
};

export default function HighlightsPage() {
  return <SeasonVideoPage tab="highlights" />;
}
