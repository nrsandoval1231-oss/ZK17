import type { Metadata } from 'next';
import { profile, seniorSeason } from '@/content/site';
import SeasonVideoPage from '@/components/season-video-page';

export const metadata: Metadata = {
  title: `${seniorSeason.year} QB Recruiting Highlights | ${profile.name} — ZK17`,
  description: `Watch ${profile.name}’s ${seniorSeason.year} senior-season quarterback recruiting reel at ${profile.school}.`,
  alternates: { canonical: '/highlights/' },
};

export default function HighlightsPage() {
  return <SeasonVideoPage tab="highlights" />;
}
