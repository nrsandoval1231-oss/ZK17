import Link from 'next/link';
import RouteHeader from '@/components/route-header';
import { seniorSeasonLink } from '@/content/navigation';
import { athleteSources, media, profile, publicMedia, recruitingFilm } from '@/content/site';
import ResponsiveSeasonVideo from '@/components/responsive-season-video';
import styles from './season-video-page.module.css';

type Tab = 'football-1' | 'highlights';

const tabs = [
  { id: 'football-1', ...seniorSeasonLink },
  { id: 'highlights', href: recruitingFilm.fallbackHref, label: 'HIGHLIGHTS' },
] as const;

export default function SeasonVideoPage({ tab }: { tab: Tab }) {
  const isFootball = tab === 'football-1';
  const assetId = isFootball ? 'zephyr-senior-season' : recruitingFilm.assetId;
  const video = publicMedia(media).find((item) => item.id === assetId && item.kind === 'video');
  const desktopVideo = isFootball
    ? publicMedia(media).find((item) => item.id === 'zephyr-senior-season-football-1-desktop' && item.kind === 'video')
    : undefined;

  return (
    <>
      <RouteHeader />
      <main id="main" className={isFootball ? `${styles.page} ${styles.footballPage}` : styles.page}>
        <header className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>{profile.name.toUpperCase()} <span>·</span> {profile.teamName.toUpperCase()} <span>·</span> #{profile.number}</p>
            {isFootball ? (
              <>
                <h1>THE SENIOR SEASON</h1>
                <p className={styles.edition}>Final Football 1 Edition</p>
              </>
            ) : (
              <h1>RECRUITING<br /><span>HIGHLIGHTS.</span></h1>
            )}
          </div>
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
          <section className={styles.feature} aria-label={video.title}>
            {!isFootball && <h2>{video.title}</h2>}
            <div className={isFootball ? `${styles.player} ${styles.footballPlayer}` : styles.player} data-video-stage>
              {isFootball ? (
                <ResponsiveSeasonVideo
                  video={video}
                  desktopVideo={desktopVideo}
                />
              ) : (
                <video controls playsInline preload="metadata" poster={video.poster} aria-label={video.title}>
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support video playback. <a href={video.src}>Download the video</a>.
                </video>
              )}
            </div>
            {!isFootball && (
              <div>
                <p><a className="text-action" href={recruitingFilm.hudlUrl}>WATCH THE SENIOR-SEASON REEL ON HUDL</a></p>
                <p><a className="text-action" href={video.src}>OPEN DIRECT VIDEO</a></p>
                <p><a className="text-action" href={athleteSources.hudl}>ANNA HIGH SCHOOL HUDL PROFILE</a></p>
              </div>
            )}
          </section>
        )}
      </main>
    </>
  );
}
