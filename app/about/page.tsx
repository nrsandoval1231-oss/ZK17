import type { Metadata } from 'next';
import Link from 'next/link';
import EditorialPhoto from '@/components/editorial-photo';
import RecruitingActions from '@/components/recruiting-actions';
import RouteHeader from '@/components/route-header';
import { seniorSeasonLink } from '@/content/navigation';
import { athleteSources, media, offFieldFeatures, previewPhotos, profile, publicScenePhotos, scenePhotoAssignments, seniorSeason, seniorSeasonTotals } from '@/content/site';

export const metadata: Metadata = {
  title: `About ${profile.name} | ZK17`,
  description: `Meet ${profile.name}, Class of ${profile.classYear} quarterback from ${profile.school}, and explore his football background and Beyond 17 picks.`,
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  const approved = [...new Map(publicScenePhotos(scenePhotoAssignments, media).map(photo => [photo.id, photo])).values()];
  const previewEnabled = process.env.PREVIEW_MEDIA_MODE !== 'false' || process.env.PUBLIC_RELEASE === 'true';
  const photos = approved.length ? approved : previewEnabled ? previewPhotos.slice(0, 3) : [];
  const [portrait, ...gallery] = photos;

  return (
    <>
      <RouteHeader />
      <main id="main" className="about-editorial">
        <header className={`about-lead ${portrait ? 'about-lead-with-portrait' : ''}`}>
          <div>
            <p className="eyebrow">{profile.school} / Class of {profile.classYear}</p>
            <h1>{profile.name}<span>.</span></h1>
            <p className="about-intro">{profile.position} · #{profile.number} · {profile.location}</p>
            <RecruitingActions />
          </div>
          {portrait && (
            <EditorialPhoto photo={portrait} className="route-gallery about-portrait" sizes="(max-width: 700px) 90vw, 43vw" />
          )}
        </header>
        <section className="about-story" aria-labelledby="about-football">
          <div>
            <p className="eyebrow">Football</p>
            <h2 id="about-football">The quarterback.</h2>
            <p>{profile.name} played at Denton Guyer before joining {profile.school} for his senior season. At the Elite 11 Dallas regional, Prep Redzone highlighted his work in the quarterback drills. Its summer evaluation pointed to a quick release and the ability to make throws outside the pocket.</p>
            <p className="about-source-links">
              <a href="https://www.on3.com/rivals/zephyr-kreye-242403/">Rivals</a>
              <a href="https://prepredzone.com/2026/03/bryant-white-and-nussmeier-among-standouts-at-elite-11-dallas/">Elite 11 Dallas coverage</a>
              <a href="https://prepredzone.com/2026/07/eyes-on-the-pocket-ranked-2027-qbs-elevating-their-games-in-2026/">Summer evaluation</a>
            </p>
            {seniorSeason.published && (
              <>
                <p>In {seniorSeason.year}, Kreye accounted for {seniorSeasonTotals.yards.toLocaleString('en-US')} yards and {seniorSeasonTotals.touchdowns} touchdowns in {seniorSeason.games} games. The {profile.teamName} went {seniorSeason.team.districtWins}–{seniorSeason.team.districtLosses} in district play, won the {seniorSeason.team.district} championship and finished {seniorSeason.team.wins}–{seniorSeason.team.losses} after reaching the regional semifinal.</p>
                <p className="about-source-links">
                  <a href={athleteSources.maxPreps}>Senior-season statistics</a>
                  <a href={athleteSources.district}>District championship</a>
                  <a href={athleteSources.playoffs}>Regional semifinal</a>
                </p>
              </>
            )}
            <p>Preparation and discipline run through ZK17’s story. The senior-season documentary follows his time with Anna.</p>
            <Link className="text-action about-documentary" href={seniorSeasonLink.href} prefetch={false}>Watch the senior-season documentary</Link>
          </div>
          {gallery.length > 0 && (
            <div className="about-photo-pair">
              {gallery.map(photo => <EditorialPhoto key={photo.id} photo={photo} sizes="(max-width: 700px) 45vw, 22vw" />)}
            </div>
          )}
        </section>
        <section className="about-personal" aria-labelledby="about-beyond">
          <p className="eyebrow">Off the field</p>
          <h2 id="about-beyond">Beyond {profile.number}.</h2>
          <p>Zephyr’s favorite games, movies, TV shows and anime.</p>
          <div className="about-picks">
            {offFieldFeatures.map(({ label, verifiedDetails }) => (
              <div key={label}>
                <h3>{label}</h3>
                <ol>{verifiedDetails.map(pick => <li key={pick}>{pick}</li>)}</ol>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
