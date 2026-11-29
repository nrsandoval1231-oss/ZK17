import type { Metadata } from 'next';
import Link from 'next/link';
import RouteHeader from '@/components/route-header';
import styles from './highlights.module.css';

export const metadata: Metadata = {
  title: 'Senior Season Highlights | Zephyr Kreye — ZK17',
  alternates: { canonical: '/highlights/' },
};

export default function HighlightsPage() {
  return <><RouteHeader /><main id="main" className={styles.page}>
    <header className={styles.intro}>
      <p className={styles.eyebrow}>ZEPHYR KREYE <span>·</span> ANNA COYOTES <span>·</span> #17</p>
      <h1>THE SEASON.<br /><span>ON TAPE.</span></h1>
      <p className={styles.dek}>Watch highlights from Zephyr’s Hudl profile.</p>
      <nav className={styles.switcher} aria-label="Senior season video collection">
        <Link href="/film/" prefetch={false}>THE FILM <span aria-hidden="true">↗</span></Link><span aria-current="page">SEASON HIGHLIGHTS</span>
      </nav>
    </header>
    <section className={styles.feature} aria-labelledby="reel-title">
      <div className={styles.featureTop}><span>OFFICIAL HUDL REEL</span><span>SEASON HIGHLIGHTS</span></div>
      <div className={styles.player}>
        <iframe data-hudl-player src="https://www.hudl.com/embed/video/3/20145851/6ad4044a1c035448d31fa50d" title="Zephyr Kreye — Official Hudl Highlights" loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      </div>
      <div className={styles.caption}><h2 id="reel-title">ZEPHYR KREYE <span>·</span> #17</h2><p>Official Hudl highlights</p></div>
      <p className={styles.fallback}>Having trouble with playback? <a href="https://www.hudl.com/profile/20145851/videos" target="_blank" rel="noreferrer">Open Zephyr’s highlights on Hudl <span aria-hidden="true">↗</span></a>.</p>
    </section>
    <footer className={styles.footer}><span>EVERY SECOND COUNTS.</span><Link href="/film/" prefetch={false}>WATCH THE CINEMATIC FILM <span aria-hidden="true">↗</span></Link></footer>
  </main></>;
}
