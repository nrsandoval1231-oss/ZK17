import type { Metadata } from 'next';
import './globals.css';
import '@fontsource/barlow-condensed/latin-400.css';
import '@fontsource/barlow-condensed/latin-500.css';
import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/bodoni-moda/latin-500-italic.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/press-start-2p/latin-400.css';
import { athleteSources, profile, publicSocials, socials } from '@/content/site';
const configuredSiteUrl = process.env.SITE_URL ?? 'https://zephyrkreye.com';
const publicSiteUrl = (() => { try { const url = new URL(configuredSiteUrl ?? ''); return url.protocol === 'https:' && url.hostname.includes('.') && !/(example|localhost|127\.0\.0\.1)/i.test(url.hostname) ? url.origin : undefined; } catch { return undefined; } })();
const title = `${profile.name} — Class of ${profile.classYear} Quarterback | ZK17`;
const description = `${profile.name}, Class of ${profile.classYear} quarterback at ${profile.school} in ${profile.location}. Watch the recruiting reel and explore the official ZK17 site.`;
const sharingImage = { url: '/media/sharing/homepage-og.jpg', width: 1200, height: 630, alt: `ZK17 featuring ${profile.name} in his Anna uniform` };
export const metadata: Metadata = {
 metadataBase: publicSiteUrl ? new URL(publicSiteUrl) : undefined,
 alternates: publicSiteUrl ? { canonical: publicSiteUrl } : undefined,
 title, description,
 robots: { index: true, follow: true },
 openGraph: { title, description, url: '/', images: [sharingImage], type: 'website' },
 twitter: { card: 'summary_large_image', title, description, images: [sharingImage], creator: '@ZephyrKreye' },
 icons: { icon: [{ url: '/favicon.png?v=2', type: 'image/png', sizes: '64x64' }], apple: '/apple-touch-icon.png?v=2' },
};
// Runs in the head before body paint; a finite guard leaves blocked/failed
// enhancement readable. No-JS/reduced-motion documents keep static defaults.
const arrivalBootstrap = `(function(){
 if(location.pathname!=='/'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var root=document.documentElement,timer;
 var finish=function(state){root.setAttribute('data-arrival-boot',state);clearTimeout(timer);window.removeEventListener('arrival:motion-ready',ready);window.removeEventListener('arrival:motion-failed',failed);};
 var ready=function(){finish('ready');},failed=function(){finish('fallback');};
 root.setAttribute('data-arrival-boot','pending');
 window.addEventListener('arrival:motion-ready',ready);
 window.addEventListener('arrival:motion-failed',failed);
 timer=setTimeout(failed,5000);
})();`;
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 const jsonLd = { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: publicSiteUrl, sameAs: [athleteSources.hudl, ...publicSocials(socials).map(item => item.url)], memberOf: { '@type': 'SportsTeam', name: profile.teamName, sport: 'American football' }, description: `Class of ${profile.classYear} ${profile.position} at ${profile.school}, ${profile.location}.` };
 return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: arrivalBootstrap }} /></head><body><a className="skip-link" href="#main">Skip to content</a><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />{children}</body></html>;
}
