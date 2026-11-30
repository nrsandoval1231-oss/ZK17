import type { Metadata } from 'next';
import Link from 'next/link';
import RouteHeader from '@/components/route-header';
import { media, publicMedia } from '@/content/site';
import styles from './film.module.css';

export const metadata: Metadata = {
  title: 'Senior Season Film | Zephyr Kreye — ZK17',
  alternates: { canonical: '/film/' },
};

export default function FilmPage() {
  const approvedVideos = publicMedia(media).filter((item) => item.kind === 'video');
  const seniorSeasonCut = approvedVideos.find((item) => item.id === 'zephyr-senior-season');
  const cinematic = approvedVideos.find((item) => item.id === 'zephyr-cinematic');
  const friscoColorEdit = { src: '/media/zephyr-cinematic.mp4', poster: '/media/zephyr-cinematic-poster.webp' };

  return <><RouteHeader /><main id="main" className={styles.page}>
    <div className={styles.intro}>
      <p className={styles.eyebrow}>ZEPHYR KREYE <span>·</span> ANNA COYOTES <span>·</span> #17</p>
      <h1>THE<br />SENIOR SEASON.</h1>
      <p className={styles.dek}>One more season under the lights. Every rep, every read, every second earned.</p>
      <nav className={styles.switcher} aria-label="Senior season video collection">
        <span aria-current="page">THE FILM</span><Link href="/highlights/" prefetch={false}>SEASON HIGHLIGHTS <span aria-hidden="true">↗</span></Link>
      </nav>
    </div>
    {seniorSeasonCut?.src && <section className={styles.feature} aria-labelledby="senior-film-title">
      <div className={styles.featureTop}><span>FULL SEASON CUT</span><span>CLASS OF 2027</span></div>
      <div className={[styles.player, styles.portraitPlayer].join(" ")}><video controls playsInline preload="metadata" poster={seniorSeasonCut.poster ?? cinematic?.poster} aria-label="Zephyr Kreye senior season full film">
        <source src={seniorSeasonCut.src} type="video/mp4" />Your browser does not support video playback. <a href={seniorSeasonCut.src}>Download the film</a>.
      </video></div>
      <div className={styles.caption}><h2 id="senior-film-title">SENIOR SEASON</h2><p>Zephyr Kreye · Quarterback · #17</p></div>
    </section>}
    {cinematic?.src && <section className={styles.feature} aria-labelledby="film-title">
      <div className={styles.featureTop}><span>CINEMATIC FILM</span><span>ANNA, TEXAS · CLASS OF 2027</span></div>
      <div className={styles.player}><video controls playsInline preload="metadata" poster={cinematic.poster} aria-label="Zephyr Kreye cinematic football film">
        <source src={cinematic.src} type="video/mp4" />Your browser does not support video playback. <a href={cinematic.src}>Download the film</a>.
      </video></div>
      <div className={styles.caption}><h2 id="film-title">EVERY SECOND COUNTS.</h2><p>Zephyr Kreye · Quarterback · #17</p></div>
    </section>}
    <section className={styles.feature} aria-labelledby="frisco-title">
      <div className={styles.featureTop}><span>FRISCO · COLOR EDIT</span><span>PREVIOUSLY PUBLISHED</span></div>
      <div className={styles.player}><video controls playsInline preload="metadata" poster={friscoColorEdit.poster} aria-label="Previously published Frisco game color edit featuring Zephyr Kreye">
        <source src={friscoColorEdit.src} type="video/mp4" />Your browser does not support video playback. <a href={friscoColorEdit.src}>Download the video</a>.
      </video></div>
      <div className={styles.caption}><h2 id="frisco-title">FRISCO</h2><p>Previously published owner-supplied color edit</p></div>
    </section>
    <footer className={styles.footer}><span>THE WORK CONTINUES.</span><Link href="/highlights/" prefetch={false}>WATCH THE SEASON HIGHLIGHTS <span aria-hidden="true">↗</span></Link></footer>
  </main></>;
}
