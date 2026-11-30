import type { Metadata } from 'next';
import Link from 'next/link';
import RouteHeader from '@/components/route-header';
import { media, publicMedia } from '@/content/site';
import styles from './highlights.module.css';

export const metadata: Metadata = {
  title: 'Senior Season Highlights | Zephyr Kreye — ZK17',
  alternates: { canonical: '/highlights/' },
};

export default function HighlightsPage() {
  const film = publicMedia(media).find((item) => item.id === 'zephyr-senior-season' && item.kind === 'video');

  return <><RouteHeader /><main id="main" className={styles.page}>
    <header className={styles.intro}>
      <p className={styles.eyebrow}>ZEPHYR KREYE <span>·</span> ANNA COYOTES <span>·</span> #17</p>
      <h1>THE SEASON.<br /><span>ON TAPE.</span></h1>
      <nav className={styles.switcher} aria-label="Senior season video collection">
        <Link href="/film/" prefetch={false}>THE FILM <span aria-hidden="true">↗</span></Link><span aria-current="page">SEASON HIGHLIGHTS</span>
      </nav>
    </header>
    {film?.src && <section className={styles.feature} aria-labelledby="featured-film-title">
      <h2 id="featured-film-title">{film.title}</h2>
      <div className={styles.player}>
        <video controls playsInline preload="metadata" poster={film.poster} aria-labelledby="featured-film-title">
          <source src={film.src} type="video/mp4" />
          Your browser does not support video playback. <a href={film.src}>Download the film</a>.
        </video>
      </div>
    </section>}
  </main></>;
}
