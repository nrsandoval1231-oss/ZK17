import Link from 'next/link';
import RouteHeader from '@/components/route-header';
import { media, publicMedia } from '@/content/site';
import styles from './season-video-page.module.css';

type Tab = 'football-1' | 'highlights';

const tabs = [
  { id: 'football-1', href: '/football-1/', label: 'FOOTBALL 1' },
  { id: 'highlights', href: '/highlights/', label: 'HIGHLIGHTS' },
] as const;

export default function SeasonVideoPage({ tab }: { tab: Tab }) {
  const isFootball = tab === 'football-1';
  const assetId = isFootball ? 'zephyr-senior-season' : 'zephyr-qb-recruiting-reel';
  const video = publicMedia(media).find((item) => item.id === assetId && item.kind === 'video');

  return (
    <>
      <RouteHeader />
      <main id="main" className={styles.page}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>ZEPHYR KREYE <span>·</span> ANNA COYOTES <span>·</span> #17</p>
          <h1>
            {isFootball ? 'THE SENIOR' : 'RECRUITING'}<br />
            <span>{isFootball ? 'SEASON.' : 'HIGHLIGHTS.'}</span>
          </h1>
          <nav className={styles.switcher} aria-label="Senior season videos">
            {tabs.map(({ id, href, label }) =>
              id === tab ? (
                <span key={id} aria-current="page">{label}</span>
              ) : (
                <Link key={id} href={href} prefetch={false}>
                  {label} <span aria-hidden="true">↗</span>
                </Link>
              )
            )}
          </nav>
        </header>
        {video?.src && (
          <section className={styles.feature} aria-labelledby="featured-video-title">
            <h2 id="featured-video-title">{video.title}</h2>
            <div className={isFootball ? `${styles.player} ${styles.footballPlayer}` : styles.player}>
              <video controls playsInline preload="metadata" poster={video.poster} aria-labelledby="featured-video-title">
                <source src={video.src} type="video/mp4" />
                Your browser does not support video playback. <a href={video.src}>Download the video</a>.
              </video>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
