import announcementData from './commitment-announcement.json';

export type Verification = { verified: boolean; published: boolean; source: string | null; sourceDate: string | null };
export type PublicProfile = { name: string; school: string; teamName: string; location: string; position: string; number: string; classYear: number; commitment: string | null };
export type CommitmentAnnouncement = Verification & { rights: 'approved'; school: string; displayCopy: string };
export type CommitmentReveal = { mode: 'disabled' } | { mode: 'enabled'; school: string; displayCopy: string; sourceDate: string };
export type MediaAsset = Verification & { id: string; kind: 'photo' | 'video'; title: string; src: string | null; poster?: string; width?: number; height?: number; alt: string; focalPoint?: string; rights: 'pending' | 'approved' };
export type Highlight = Verification & { id: string; title: string; season: number; assetId: string; description?: string };
export type StatLine = Verification & { id: string; label: string; value: number; season: number; gameCount: number; metric?: 'passing-yards' | 'rushing-yards' | 'passing-td' | 'rushing-td' | 'qb-rating' | 'completion-percent'; scope?: 'season-total'; ratingMethod?: string };
export type Milestone = Verification & { id: string; date: string; title: string; detail?: string };
export type Offer = Verification & { id: string; school: string; date?: string; evidence?: string[] };
export type SocialLink = Verification & { id: string; label: string; url: string };
export type Partnership = Verification & { id: string; name: string; url?: string };
export type OffFieldFeature = { label: 'Games' | 'Movies' | 'TV Shows' | 'Anime'; verifiedDetails: string[] };
export const athleteVerificationDate = '2026-12-02';
export const athleteSources = {
 hudl: 'https://www.hudl.com/profile/20145851/Zephyr-Kreye',
 roster: 'https://www.gocoyoteu.com/sport/football/boys/?tab=roster',
 rivals: 'https://www.on3.com/rivals/zephyr-kreye-242403/',
 rallyPreps: 'https://www.rallypreps.com/athletes/zephyr-kreye-2027-guyer',
 prepRedzone: 'https://prepredzone.com/player/zephyr-kreye/',
 prepRedzoneEvaluation: 'https://prepredzone.com/2026/07/eyes-on-the-pocket-ranked-2027-qbs-elevating-their-games-in-2026/',
 sportsIllustrated: 'https://www.si.com/high-school/texas/vote-which-of-these-25-texas-junior-quarterbacks-will-be-the-best-in-2025-01k0a9hzm3pw',
 recruitingStatus: 'https://sports.yahoo.com/high-school-sports/articles/5-top-performing-dallas-area-160000434.html',
 on3Rating: 'https://www.on3.com/high-school/news/texas-high-school-football-games-of-the-week-aug-28-30/',
 maxPrepsProfile: 'https://www.maxpreps.com/tx/anna/anna-coyotes/athletes/zephyr-kreye/?careerid=ns0up151d9jp9',
 maxPreps: 'https://www.maxpreps.com/tx/anna/anna-coyotes/athletes/zephyr-kreye/football/stats/?careerid=ns0up151d9jp9',
 district: 'https://theannaprogress.com/2026/11/06/anna-coyotes-complete-perfect-regular-season-claiming-district-championship-with-56-31-victory-over-richland/',
 playoffs: 'https://theannaprogress.com/2026/11/27/anna-coyotes-overcome-two-touchdown-deficit-but-fall-to-argyle-43-36-in-final-seconds/',
};
export const profile: PublicProfile = {
 name: 'Zephyr Kreye', school: 'Anna High School', teamName: 'Anna Coyotes', location: 'Anna, Texas',
 position: 'Quarterback', number: '17', classYear: 2027, commitment: null,
};
export const recruitingStatusReport = {
 status: 'Uncommitted',
 date: '2026-11-25',
 displayDate: 'Nov 25, 2026',
 publisher: 'The Dallas Morning News',
 source: athleteSources.recruitingStatus,
} as const;
export const recruitingRating = { label: 'Three-star', publisher: 'RallyPreps', source: athleteSources.rallyPreps, verifiedOn: athleteVerificationDate } as const;
export const recruitingProfiles = [
 { label: 'Hudl · Anna High School', href: athleteSources.hudl },
 { label: 'MaxPreps · Anna', href: athleteSources.maxPrepsProfile },
 { label: 'Rivals', href: athleteSources.rivals },
 { label: 'Prep Redzone', href: athleteSources.prepRedzone },
];
export const athleteHonors = [
 { title: 'Second-team All-District quarterback', context: '2025 · District 5–6A · Denton Guyer', source: 'https://www.texashighschoolfootballhistory.com/archive/2025ad/2025alldist6A5.pdf#page=2', verifiedOn: athleteVerificationDate, published: true },
];
export const pendingAthleteFacts = {
 height: '6′5″', weight: '218 lbs', gpa: '3.6',
 recruitingStatus: 'Confirm current commitment and availability with the owner.',
 representation: 'Confirm current agency agreement and approved scope.',
 allDistrict: 'Obtain the school or district’s official award announcement.',
} as const;
export const seniorSeason = {
 year: 2026,
 games: 13,
 passing: { yards: 2609, touchdowns: 29, completions: 222, attempts: 353, interceptions: 7, completionPercent: 62.9, passerRating: 104.4 },
 rushing: { yards: 402, touchdowns: 12 },
 team: { wins: 12, losses: 1, districtWins: 8, districtLosses: 0, district: 'District 4-5A Division II', finish: 'Regional semifinalist' },
 verifiedOn: athleteVerificationDate,
 source: athleteSources.maxPreps,
 published: true,
};
export const seniorSeasonTotals = {
 yards: seniorSeason.passing.yards + seniorSeason.rushing.yards,
 touchdowns: seniorSeason.passing.touchdowns + seniorSeason.rushing.touchdowns,
 passingTdToInt: (seniorSeason.passing.touchdowns / seniorSeason.passing.interceptions).toFixed(2),
};
export const recruitingFilm = {
 hudlUrl: 'https://www.hudl.com/video/3/20145851/6b0cb5c5a34d5238ebd1fb9d',
 hudlStreamUrl: 'https://vc.hudl.com/p-highlights/User/20145851/6b0cb5c5a34d5238ebd1fb9d/f442993e_720.mp4?v=EBE7041BBC4FDF08',
 fallbackHref: '/highlights/',
 assetId: 'zephyr-qb-recruiting-reel',
} as const;
export const earnedMedia = [
 { publication: 'The Dallas Morning News', headline: '5 top performing Dallas-area quarterbacks in area round of high school football playoffs', date: '2026-11-25', displayDate: 'Nov 25, 2026', href: 'https://www.dallasnews.com/high-school-sports/football/article/dallas-area-quarterbacks-high-school-playoffs-22548363.php', alternate: athleteSources.recruitingStatus },
 { publication: 'The Anna Progress', headline: 'Anna Coyotes complete perfect regular season, claiming district championship with 56-31 victory over Richland', date: '2026-11-06', displayDate: 'Nov 6, 2026', href: athleteSources.district },
 { publication: 'The Anna Progress', headline: 'Anna Coyotes overcome two-touchdown deficit, but fall to Argyle 43-36 in final seconds', date: '2026-11-27', displayDate: 'Nov 27, 2026', href: athleteSources.playoffs },
];
export const media: MediaAsset[] = [
 { id: 'zephyr-cinematic', kind: 'video', title: 'Zephyr Kreye — Cinematic Film', src: '/media/zephyr-monochrome-full.mp4', poster: '/media/zephyr-cinematic-poster.webp', alt: 'Cinematic football footage featuring Zephyr Kreye', rights: 'approved', verified: true, published: true, source: 'Owner-supplied video upload', sourceDate: '2026-11-01' },
 { id: 'zephyr-senior-season', kind: 'video', title: 'The Senior Season — Final Football 1 Edition', src: '/media/zephyr-senior-season-football-1.mp4', poster: '/media/zephyr-senior-season-football-1-poster.webp', width: 720, height: 1280, alt: 'The Senior Season film featuring Zephyr Kreye', rights: 'approved', verified: true, published: true, source: 'Owner-approved final Football 1 cut for website release', sourceDate: '2026-11-30' },
 { id: 'zephyr-senior-season-football-1-desktop', kind: 'video', title: 'The Senior Season — Final Football 1 Edition', src: '/media/zephyr-senior-season-football-1-desktop.mp4', poster: '/media/zephyr-senior-season-football-1-desktop-poster.webp', width: 1280, height: 720, alt: 'The Senior Season film featuring Zephyr Kreye', rights: 'approved', verified: true, published: true, source: 'Owner-directed widescreen presentation of the final Football 1 cut', sourceDate: '2026-11-30' },
 { id: 'zephyr-qb-recruiting-reel', kind: 'video', title: 'Zephyr Kreye — 2026 QB Recruiting Reel', src: '/media/zephyr-qb-recruiting-reel.mp4', poster: '/media/zephyr-qb-recruiting-reel-poster.webp', width: 1280, height: 720, alt: '2026 quarterback recruiting highlights featuring Zephyr Kreye', rights: 'approved', verified: true, published: true, source: 'Owner-directed website release from the 2026 QB Recruiting Reel Hudl Cut V4', sourceDate: '2026-11-29' },
];
export const highlights: Highlight[] = [];
const anna2026MaxPreps = {
 verified: true, published: true, season: seniorSeason.year, gameCount: seniorSeason.games, scope: 'season-total' as const,
 source: seniorSeason.source,
 sourceDate: '2026-11-28',
};
export const stats: StatLine[] = [
 { ...anna2026MaxPreps, id: 'anna-2026-pass-yards', metric: 'passing-yards', label: 'Passing yards', value: seniorSeason.passing.yards },
 { ...anna2026MaxPreps, id: 'anna-2026-rush-yards', metric: 'rushing-yards', label: 'Rushing yards', value: seniorSeason.rushing.yards },
 { ...anna2026MaxPreps, id: 'anna-2026-pass-td', metric: 'passing-td', label: 'Passing touchdowns', value: seniorSeason.passing.touchdowns },
 { ...anna2026MaxPreps, id: 'anna-2026-rush-td', metric: 'rushing-td', label: 'Rushing touchdowns', value: seniorSeason.rushing.touchdowns },
 { ...anna2026MaxPreps, id: 'anna-2026-rating', metric: 'qb-rating', label: 'QB rating', value: seniorSeason.passing.passerRating, ratingMethod: 'MaxPreps passer rating' },
 { ...anna2026MaxPreps, id: 'anna-2026-completion', metric: 'completion-percent', label: 'Completion percentage', value: seniorSeason.passing.completionPercent },
];
export const milestones: Milestone[] = [{ id: 'anna-hs', date: 'CLASS OF 2027', title: profile.school, verified: true, published: true, source: athleteSources.roster, sourceDate: athleteVerificationDate }];
// Both the cited report and RallyPreps list each offer. Source dates here record
// the evidence review, not the offer announcement date.
const historicalOfferGroups = [
 { source: athleteSources.rivals, schools: ['TCU', 'Oklahoma State', 'Texas Tech', 'Houston', 'North Texas', 'Texas State', 'Colorado State'] },
 { source: athleteSources.sportsIllustrated, schools: ['UTSA', 'UTEP', 'Sacramento State'] },
 { source: athleteSources.prepRedzoneEvaluation, schools: ['Lamar', 'Nicholls'] },
];
export const offers: Offer[] = historicalOfferGroups.flatMap(({ source, schools }) => schools.map(school => ({
 id: school.toLowerCase().replaceAll(' ', '-'),
 school, source, sourceDate: athleteVerificationDate, evidence: [source, athleteSources.rallyPreps], verified: true, published: true,
})));
const ownerSocialProfile = { verified: true, published: true, source: 'Owner-supplied profile link', sourceDate: '2026-11-03' };
export const socials: SocialLink[] = [
 { ...ownerSocialProfile, id: 'x', label: 'X', url: 'https://x.com/ZephyrKreye' },
 { ...ownerSocialProfile, id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/zephrok/' },
 { ...ownerSocialProfile, id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@z_.cry' },
];
export const partnerships: Partnership[] = [];
// Owner-supplied top-three picks, in the supplied order.
export const offFieldFeatures: OffFieldFeature[] = [
 { label: 'Games', verifiedDetails: ['Madden', 'GTA 6', 'The Last of Us'] },
 { label: 'Movies', verifiedDetails: ['A Bronx Tale', 'Interstellar', 'Step Brothers'] },
 { label: 'TV Shows', verifiedDetails: ['The Sopranos', 'Breaking Bad', 'Game of Thrones'] },
 { label: 'Anime', verifiedDetails: ['Attack on Titan', 'Fullmetal Alchemist: Brotherhood', 'Vinland Saga'] },
];
export const commitmentAnnouncement = announcementData as CommitmentAnnouncement | null;
export function publicCommitmentReveal(mode: string | undefined, announcement: CommitmentAnnouncement | null): CommitmentReveal {
 if (mode !== 'enabled') return { mode: 'disabled' };
 if (!announcement || !eligible(announcement) || announcement.rights !== 'approved' || !announcement.school.trim() || !announcement.displayCopy.trim()) throw new Error('Commitment reveal requires a source-backed, published, owner-approved announcement record.');
 return { mode: 'enabled', school: announcement.school.trim(), displayCopy: announcement.displayCopy.trim(), sourceDate: announcement.sourceDate! };
}
function eligible(item: Verification): boolean { const timestamp = item.sourceDate ? Date.parse(item.sourceDate) : NaN; return item.verified && item.published && !!item.source?.trim() && Number.isFinite(timestamp); }
export function publicMedia(items: MediaAsset[]): MediaAsset[] { return items.filter((item) => eligible(item) && item.rights === 'approved' && !!item.src?.startsWith('/media/')); }
export function publicHighlights(items: Highlight[], assets: MediaAsset[], season?: number): Highlight[] {
 const validVideoAssets = new Set(publicMedia(assets).filter((asset) => asset.kind === 'video').map((asset) => asset.id));
 return items.filter((item) => eligible(item) && validVideoAssets.has(item.assetId) && Number.isInteger(item.season) && item.season > 0 && (season === undefined || item.season === season));
}
export function publicStats(items: StatLine[], season?: number): StatLine[] { return items.filter((item) => eligible(item) && Number.isFinite(item.value) && Number.isInteger(item.season) && item.season > 0 && Number.isInteger(item.gameCount) && item.gameCount > 0 && (season === undefined || item.season === season)); }
export function publicMilestones(items: Milestone[]): Milestone[] { return items.filter(eligible); }
export function publicOffers(items: Offer[]): Offer[] { return items.filter(eligible); }
export function publicSocials(items: SocialLink[]): SocialLink[] { return items.filter((item) => eligible(item) && /^https:\/\//i.test(item.url)); }
export function publicPartnerships(items: Partnership[]): Partnership[] { return items.filter(eligible); }
export type PhotoScene = 'arrival' | 'on-field' | 'off-field' | 'closing';
export type ScenePhotoAssignment = { scene: PhotoScene; assetId: string };
export type ScenePhoto = { kind: 'approved'; id: string; scene: PhotoScene; src: string; width: number; height: number; alt: string; focalPoint: string };
export type PreviewPhoto = { kind: 'preview'; id: string; src: string; width: number; height: number; alt: string; focal: string; label: 'PREVIEW CROP · ORIGINAL PENDING' | 'OWNER-SUPPLIED PHOTO' };
export const scenePhotoAssignments: ScenePhotoAssignment[] = [];
export function publicScenePhotos(assignments: ScenePhotoAssignment[], assets: MediaAsset[]): ScenePhoto[] {
 const approvedPhotos = new Map(publicMedia(assets).filter((asset) => asset.kind === 'photo' && Number.isInteger(asset.width) && (asset.width ?? 0) > 0 && Number.isInteger(asset.height) && (asset.height ?? 0) > 0 && !!asset.alt.trim()).map((asset) => [asset.id, asset]));
 const occupied = new Set<PhotoScene>();
 return assignments.flatMap((assignment) => {
  const asset = approvedPhotos.get(assignment.assetId);
  if (!asset || occupied.has(assignment.scene)) return [];
  occupied.add(assignment.scene);
  return [{ kind: 'approved' as const, id: asset.id, scene: assignment.scene, src: asset.src!, width: asset.width!, height: asset.height!, alt: asset.alt, focalPoint: asset.focalPoint ?? '50% 50%' }];
 });
}
export const previewPhotos: PreviewPhoto[] = [
 { kind: 'preview', id: 'arrival', src: '/media/arrival-706.webp', width: 706, height: 690, alt: 'Zephyr Kreye wearing number 17 in a black uniform and helmet, photographed in black and white.', focal: '43% 32%', label: 'PREVIEW CROP · ORIGINAL PENDING' },
 { kind: 'preview', id: 'on-field', src: '/media/on-field-706.webp', width: 706, height: 750, alt: 'Zephyr Kreye, number 17 in a black uniform, preparing to throw during a football game.', focal: '50% 53%', label: 'PREVIEW CROP · ORIGINAL PENDING' },
 { kind: 'preview', id: 'portrait', src: '/media/portrait-706.webp', width: 706, height: 740, alt: 'Zephyr Kreye seated on the sideline in his number 17 black uniform.', focal: '51% 36%', label: 'PREVIEW CROP · ORIGINAL PENDING' },
 { kind: 'preview', id: 'throwing', src: '/media/throwing-706.webp', width: 706, height: 730, alt: 'Zephyr Kreye viewed from behind, wearing a purple number 17 uniform and preparing to throw.', focal: '50% 40%', label: 'PREVIEW CROP · ORIGINAL PENDING' },
 { kind: 'preview', id: 'running', src: '/media/running-706.webp', width: 706, height: 620, alt: 'Zephyr Kreye carrying the football in a purple uniform.', focal: '49% 62%', label: 'PREVIEW CROP · ORIGINAL PENDING' },
];
