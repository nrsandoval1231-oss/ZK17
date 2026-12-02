import type { Metadata } from 'next';
import { profile } from '@/content/site';
import SeasonVideoPage from '@/components/season-video-page';

export const metadata: Metadata = {
  title: 'The Senior Season — Final Football 1 Edition | Zephyr Kreye',
  description: `Watch the official ZK17 senior-season documentary featuring ${profile.name} at ${profile.school}.`,
  alternates: { canonical: '/football-1/' },
};

export default function FootballOnePage() {
  return <SeasonVideoPage tab="football-1" />;
}
