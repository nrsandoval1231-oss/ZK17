import { siteMetadata } from '@/lib/site-metadata';
import Link from 'next/link';
import RouteHeader from '@/components/route-header';
import SnapshotShare from '@/components/snapshot-share';
import { inquiryPageRecord, nilContactRecord, publicNilContact, recruitingInquiryHref } from '@/content/contact';
import { seniorSeasonLink } from '@/content/navigation';
import {
  athleteHonors, athleteSources, earnedMedia, media, profile, publicMedia, publicOffers, offers, recruitingFilm,
  recruitingProfiles, recruitingRating, recruitingStatusReport, seniorSeason, seniorSeasonTotals,
} from '@/content/site';
import styles from './recruiting.module.css';

const title = `${profile.name} | Class of ${profile.classYear} QB Recruiting`;
const description = `${profile.name}, Class of ${profile.classYear} quarterback at ${profile.school} in ${profile.location}. Watch his senior recruiting reel, review season stats and find recruiting contacts.`;
export const metadata = siteMetadata('/recruiting/', title, description, 'recruiting');

const format = (value: number) => value.toLocaleString('en-US');

export default function RecruitingPage() {
  const video = publicMedia(media).find(asset => asset.id === recruitingFilm.assetId);
  const contact = publicNilContact(nilContactRecord);
  const inquiryPage = publicNilContact(inquiryPageRecord);
  const historicalOffers = publicOffers(offers);
  const { passing, rushing, team } = seniorSeason;
  const metrics = [
    ['Passing yards', format(passing.yards)],
    ['Passing touchdowns', passing.touchdowns],
    ['Rushing yards', format(rushing.yards)],
    ['Rushing touchdowns', rushing.touchdowns],
    ['Completions / attempts', `${passing.completions} / ${passing.attempts}`],
    ['Completion percentage', `${passing.completionPercent}%`],
    ['MaxPreps passer rating', passing.passerRating],
    ['Passing TD-to-INT ratio', `${seniorSeasonTotals.passingTdToInt}:1`],
    ['Interceptions', passing.interceptions],
    ['Games played', seniorSeason.games],
  ];
  return (
    <>
      <RouteHeader />
      <main className={styles.page} id="main">
        <header className={styles.hero}>
          <div className={styles.identity}>
            <p className="eyebrow"><i /> COLLEGE FOOTBALL RECRUITING</p>
            <h1>{profile.name}</h1>
            <p className={styles.position}>{profile.position} · #{profile.number} · Class of {profile.classYear}</p>
            <p>{profile.school} · {profile.location}</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#film">WATCH RECRUITING FILM</a>
              <a className={styles.secondary} href="#contact">RECRUITING CONTACT</a>
            </div>
            <p className={styles.status}>{profile.commitment ?? <a href={recruitingStatusReport.source}>Reported {recruitingStatusReport.status.toLowerCase()} · <time dateTime={recruitingStatusReport.date}>{recruitingStatusReport.displayDate}</time></a>}</p>
          </div>
          <picture className={styles.portrait}>
            <source type="image/avif" srcSet="/media/portrait-360.avif 360w, /media/portrait-540.avif 540w, /media/portrait-706.avif 706w" sizes="(max-width: 719px) 100vw, 40vw" />
            {/* Static export serves the owner's approved responsive image variants directly. */}
            <img src="/media/portrait-706.webp" srcSet="/media/portrait-360.webp 360w, /media/portrait-540.webp 540w, /media/portrait-706.webp 706w" sizes="(max-width: 719px) 100vw, 40vw" width={706} height={740} fetchPriority="high" alt={`${profile.name} seated on the sideline in his black number ${profile.number} Anna uniform`} />
          </picture>
        </header>

        <section id="film" className={styles.section} aria-labelledby="recruiting-film">
          <div><p className="eyebrow">{seniorSeason.year} · {profile.school.toUpperCase()}</p><h2 id="recruiting-film">Recruiting film</h2>
            <p>Watch the 2026 Anna senior-season Hudl reel here.</p>
            <p><a className="text-action" href={recruitingFilm.hudlUrl}>OPEN ON HUDL</a></p>
            <p><Link prefetch={false} className="text-action" href={recruitingFilm.fallbackHref}>WATCH THE SITE-HOSTED RECRUITING REEL</Link></p>
            {video?.src && <p><a className="text-action" href={video.src}>OPEN FALLBACK MP4</a></p>}
            <p><Link prefetch={false} className="text-action" href={seniorSeasonLink.href}>WATCH THE SENIOR-SEASON DOCUMENTARY</Link></p>
          </div>
          <video
            className={styles.filmPlayer}
            width={1280}
            height={720}
            controls
            playsInline
            preload="none"
            poster={video?.poster}
            aria-label={`${profile.name}’s ${seniorSeason.year} Anna senior-season Hudl reel`}
          >
            <source src={recruitingFilm.hudlStreamUrl} type="video/mp4" />
            {video?.src && <source src={video.src} type="video/mp4" />}
            <a href={recruitingFilm.hudlUrl}>Watch the reel on Hudl</a>.
          </video>
        </section>

        <section className={styles.section} aria-labelledby="senior-numbers">
          <div><p className="eyebrow">{seniorSeason.year} SENIOR SEASON</p><h2 id="senior-numbers">Season performance</h2>
            <dl className={styles.totals}>
              <div><dt>Total yards</dt><dd>{format(seniorSeasonTotals.yards)}</dd></div>
              <div><dt>Total touchdowns</dt><dd>{seniorSeasonTotals.touchdowns}</dd></div>
            </dl>
            <a className="text-action" href={athleteSources.maxPreps}>MAXPREPS SEASON STATISTICS</a>
          </div>
          <dl className={styles.metrics}>{metrics.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </section>

        <section className={styles.section} aria-labelledby="achievements">
          <div><h2 id="achievements">Honors &amp; team achievements</h2><p>{profile.teamName} · {seniorSeason.year}</p></div>
          <ul className={styles.editorialList}>
            <li><a href={athleteSources.district}>{team.district} champions</a><p>{team.districtWins}–{team.districtLosses} district record</p></li>
            <li><a href={athleteSources.playoffs}>UIL {team.finish.toLowerCase()}</a><p>{team.wins}–{team.losses} overall record</p></li>
            {athleteHonors.filter(honor => honor.published).map(honor => <li key={honor.title}><a href={honor.source}>{honor.title}</a><p>{honor.context}</p></li>)}
          </ul>
        </section>

        <section id="contact" className={styles.section} aria-labelledby="recruiting-contact">
          <div><h2 id="recruiting-contact">Recruiting contact</h2><p>For current availability, measurables and academic information.</p></div>
          <div>
            {contact && <a className={styles.primary} href={recruitingInquiryHref(contact)}>EMAIL A RECRUITING INQUIRY</a>}
            {inquiryPage && <p><a className="text-action" href={inquiryPage.href}>TEAM SPORTS AGENCY CONTACT PAGE</a></p>}
            <p><Link prefetch={false} href="/nil-recruiting/" className="text-action">NIL, BUSINESS AND MEDIA INQUIRIES</Link></p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="offers">
          <div><h2 id="offers">Scholarship offers</h2><p>Historical offers. Contact for current recruiting opportunities.</p></div>
          <ul className={styles.editorialList}>{historicalOffers.map(offer => <li key={offer.id}><a href={offer.source ?? undefined}>{offer.school}</a></li>)}</ul>
        </section>

        <section className={styles.section} aria-labelledby="background">
          <div><h2 id="background">Athlete background</h2><p>{profile.name} played quarterback for {profile.school} as a senior and helped the {profile.teamName} win their district and reach the regional semifinal.</p><Link prefetch={false} href="/about/" className="text-action">ABOUT ZEPHYR</Link></div>
          <div><h3>Recruiting profiles</h3><p><a className="text-action" href={recruitingRating.source}>{recruitingRating.label} quarterback · {recruitingRating.publisher}</a></p><ul className={styles.editorialList}>{recruitingProfiles.map(item => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul></div>
        </section>

        <section className={styles.section} aria-labelledby="coverage">
          <h2 id="coverage">In the press</h2>
          <ul className={styles.editorialList}>{earnedMedia.map(item => <li key={item.href}><p>{item.publication} · <time dateTime={item.date}>{item.displayDate}</time></p><a href={item.href}>{item.headline}</a>{item.alternate && <p><a href={item.alternate}>Syndicated copy</a></p>}</li>)}</ul>
        </section>
        <footer className={styles.footer}><SnapshotShare /></footer>
      </main>
    </>
  );
}
