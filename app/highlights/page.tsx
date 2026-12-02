import { siteMetadata } from '@/lib/site-metadata';
import { profile, seniorSeason } from '@/content/site';
import SeasonVideoPage from '@/components/season-video-page';

export const metadata = siteMetadata(
  '/highlights/',
  `${seniorSeason.year} QB Recruiting Highlights | ${profile.name} — ZK17`,
  `Watch ${profile.name}’s ${seniorSeason.year} senior-season quarterback recruiting reel at ${profile.school}.`,
  'recruiting',
);

export default function HighlightsPage() {
  return <SeasonVideoPage tab="highlights" />;
}
