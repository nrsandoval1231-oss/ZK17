import Link from 'next/link';
import Image from 'next/image';
import BrandLogo from './brand-logo';
import OffFieldArcade from './offfield-arcade';
import JourneyCarousel from './journey-carousel';
import EditorialPhoto, { type EditorialPhotoSource } from './editorial-photo';
import { homepageStatistics, homepageStatsSeason } from '@/content/homepage-stats';
import { seniorSeasonLink } from '@/content/navigation';
import type { OffFieldFeature, PublicProfile, SocialLink, StatLine } from '@/content/site';
import type { PublicNilContact } from '@/content/contact';
import styles from './homepage-chapters.module.css';

const approvedGamePhotos = [
 {src:'/media/arrival-montage/2026-08-30_instagram_DcrQ0a7GzXN-4.jpg',alt:'Zephyr Kreye wearing a white number 17 jersey, seen from behind at field level.',caption:'FIELD / NUMBER 17'},
 {src:'/media/arrival-montage/2026-08-30_instagram_DcrQ0a7GzXN-5.jpg',alt:'Zephyr Kreye celebrating with Anna teammates after a play.',caption:'CELEBRATION / ANNA'},
 {src:'/media/arrival-montage/2026-09-13_instagram_DdPP_jJm_6P-2.jpg',alt:'Zephyr Kreye carrying the football in a white number 17 jersey and purple pants.',caption:'ON THE MOVE / NUMBER 17'},
 {src:'/media/arrival-montage/2026-09-28_instagram_Dd2BzvLm11i-1.jpg',alt:'Zephyr Kreye holding the football in a white Anna uniform.',caption:'IN POSSESSION / ANNA'},
 {src:'/media/arrival-montage/2026-09-28_instagram_Dd2BzvLm11i-3.jpg',alt:'Anna players lined up on the field in a monochrome team formation.',caption:'TEAM CONTEXT / ANNA'},
 {src:'/media/arrival-montage/2026-10-06_instagram_DeIdiOjDl_s-4.jpg',alt:'Zephyr Kreye in a purple number 17 uniform under the stadium lights.',caption:'UNDER THE LIGHTS / NUMBER 17'},
 {src:'/media/arrival-montage/2026-10-11_instagram_DeXXLOBG2zQ-1.jpg',alt:'Zephyr Kreye wearing a white number 17 jersey on the field.',caption:'FIELD / NUMBER 17'},
 {src:'/media/arrival-montage/2026-10-11_instagram_DeXXLOBG2zQ-3.jpg',alt:'Zephyr Kreye preparing to throw in a white number 17 jersey.',caption:'READY TO THROW / NUMBER 17'},
 {src:'/media/arrival-montage/2026-10-26_instagram_De9-EMzm1tD-2.jpg',alt:'Zephyr Kreye celebrating with an Anna teammate in purple uniforms.',caption:'CELEBRATION / ANNA'},
];

type Props = { profile: PublicProfile; fieldPhoto?: EditorialPhotoSource; personalPhoto?: EditorialPhotoSource; footerPhoto?: EditorialPhotoSource; gallery: EditorialPhotoSource[]; stats: StatLine[]; features: OffFieldFeature[]; socials: SocialLink[]; nilContact: PublicNilContact | null };
export default function HomepageChapters({profile,fieldPhoto,personalPhoto,footerPhoto,gallery,stats,features,socials,nilContact}: Props) {
 const metrics=homepageStatistics(stats);
 return <div className={styles.chapters}>
  <section id="on-field" className={styles.field} aria-labelledby="field-title">
   <div className={styles.fieldHero}>
    {fieldPhoto && <EditorialPhoto photo={fieldPhoto} className={`${styles.fieldPhoto} field-photo`} sizes="(max-width: 600px) 100vw, 58vw"/>}
    <div className={styles.fieldCopy}><p className={styles.index}>03 <span>/</span> {profile.name.toUpperCase()} <span>/</span> QB <span>/</span> #{profile.number}</p><i className={styles.rule}/><h2 id="field-title">ON THE<br/><em>FIELD</em></h2><p className={styles.tagline}>THE COMPETITOR.</p></div>
   </div>
   <div className={styles.stats} aria-label={`${homepageStatsSeason} season statistics`}>
    {metrics.map(metric=><div className={styles.stat} key={metric.label}><strong aria-label={metric.value===null?'Unavailable':undefined}>{metric.value===null?'—':metric.value.toLocaleString('en-US')+(metric.label==='COMP %'?'%':'')}</strong><span>{metric.label}</span><i/><small>{metric.value===null?'NOT YET VERIFIED':metric.note}</small></div>)}
   </div>
   <p className={styles.statsScope}>{homepageStatsSeason} SEASON <span>·</span> {metrics.every(metric=>metric.value===null)?'VERIFIED SEASON RECORD PENDING':<>FINAL · 13 GAMES · <a href={metrics[0].sources[0]} target="_blank" rel="noopener noreferrer">MAXPREPS <span className="sr-only">(opens in a new tab)</span></a></>}</p>
   <nav className={styles.filmEntries} aria-label="Watch Zephyr in action">
    <Link href={seniorSeasonLink.href} prefetch={false} className={styles.filmEntry}><span className={styles.playMark} aria-hidden="true">▶</span><span><small>FULL FILM</small><strong>{seniorSeasonLink.label}</strong></span><span className={styles.entryArrow} aria-hidden="true">↗</span></Link>
    <Link href="/highlights/" prefetch={false} className={styles.filmEntry}><span className={styles.playMark} aria-hidden="true">▶</span><span><small>2026 QB RECRUITING REEL</small><strong>SEE THE HIGHLIGHTS</strong></span><span className={styles.entryArrow} aria-hidden="true">↗</span></Link>
   </nav>
   <div className={styles.approvedGallery} role="region" aria-labelledby="approved-gallery-title">
    <div className={styles.galleryHeading}><p className={styles.index}>GAME DAY <i/></p><h3 id="approved-gallery-title">A SEASON <em>IN FRAMES.</em></h3><p>Nine owner-approved photographs from the Anna story.</p></div>
    <div className={styles.approvedGrid}>{approvedGamePhotos.map((photo,index)=><figure className={styles.approvedFrame} key={photo.src}><Image src={photo.src} alt={photo.alt} width={1365} height={1820} unoptimized loading={index<3?'eager':'lazy'} /><figcaption>{photo.caption}</figcaption></figure>)}</div>
   </div>
  </section>
  <section id="off-field" className={styles.beyond} aria-labelledby="off-title">
   {personalPhoto && <EditorialPhoto photo={personalPhoto} className={styles.personalPhoto} sizes="(max-width: 600px) 100vw, 50vw"/>}
   <div className={styles.beyondCopy}><p className={styles.index}>04 <i/></p><h2 id="off-title">BEYOND <em>17</em></h2><p className={styles.subtitle}>Beyond the lights. Beyond the game. Beyond 17.</p><p className={styles.introduction}>A look at Zephyr’s world beyond football — the games, movies, and stories he comes back to.</p><OffFieldArcade features={features} athleteName={profile.name} compact/></div>
  </section>
  <JourneyCarousel photos={gallery} socials={socials}/>
  <footer id="closing" className={styles.footer}>
   <div className={styles.footerTop}>
    <Link href="/" aria-label="ZK17 home"><BrandLogo className={styles.footerLogo}/></Link>
    <p className={styles.footerStatement}>THE STORY IS STILL BEING WRITTEN.<br/>{profile.name.toUpperCase()} · QB1<br/>BIGGER STAGE. SAME MINDSET.</p>
    <a className={styles.footerBackTop} href="#arrival">BACK TO TOP</a>
   </div>
   <div className={styles.footerIdentity}>
    <BrandLogo className={styles.footerMonogram}/>
    {footerPhoto && <EditorialPhoto photo={footerPhoto} className={styles.footerPortrait} sizes="(max-width: 600px) 86vw, 40vw"/>}
   </div>
   <div className={styles.footerBottom}>
    <span>© {new Date().getFullYear()} {profile.name.toUpperCase()}</span>
    <nav className={styles.footerLinks} aria-label="Contact and recruiting"><Link href="/nil-recruiting/">NIL / RECRUITING</Link><Link href="/recruiting/">RECRUITING SNAPSHOT</Link>{nilContact && <a href={nilContact.href}>CONTACT</a>}</nav>
   </div>
  </footer>
 </div>;
}
