import type { Metadata } from 'next';
import SeasonVideoPage from '@/components/season-video-page';

export const metadata: Metadata = {
  title: 'The Senior Season — Final Football 1 Edition | Zephyr Kreye',
  alternates: { canonical: '/football-1/' },
};

export default function FootballOnePage() {
  return <SeasonVideoPage tab="football-1" />;
}
