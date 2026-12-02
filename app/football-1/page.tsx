import { siteMetadata } from '@/lib/site-metadata';
import { profile } from '@/content/site';
import SeasonVideoPage from '@/components/season-video-page';

export const metadata = siteMetadata(
  '/football-1/',
  `The Senior Season — Final Football 1 Edition | ${profile.name}`,
  `Watch the official ZK17 senior-season documentary featuring ${profile.name} at ${profile.school}.`,
);

export default function FootballOnePage() {
  return <SeasonVideoPage tab="football-1" />;
}
