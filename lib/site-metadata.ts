import type { Metadata } from 'next';
import { profile } from '@/content/site';

export function siteMetadata(
  path: string,
  title: string,
  description: string,
  card: 'homepage' | 'recruiting' = 'homepage',
): Metadata {
  const image = {
    url: '/media/sharing/' + card + '-og.jpg',
    width: 1200,
    height: 630,
    alt: profile.name + ' in his Anna uniform on the ZK17 ' + (card === 'recruiting' ? 'recruiting card' : 'site card'),
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
