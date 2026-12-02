import { createHash } from 'node:crypto';
import { mkdir, readFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { chromium } from '@playwright/test';
import { profile, seniorSeason, seniorSeasonTotals } from '../content/site';
import approvals from '../content/media-approvals.json';

const mark = '/brand/zk17-monogram-512-v2.png';
const helmet = '/media/arrival-706.webp';
const portrait = '/media/portrait-706.webp';
const action = '/media/on-field-owner-2026-10-16.jpg';
const host = 'zephyrkreye.com';
const identity = `${profile.position} #${profile.number} · Class of ${profile.classYear}`;
const numberFormat = new Intl.NumberFormat('en-US');
if (!seniorSeason.published) throw new Error('Senior season figures must be approved for publication.');

async function embedded(path: string, mime: string) {
  const data = await readFile(path);
  return `data:${mime};base64,${data.toString('base64')}`;
}

async function approvedImage(path: string, mime: string) {
  const approval = approvals.records.find((record) =>
    record.status === 'approved' && record.outputPaths.includes(path)
  );
  const expected = path === mark
    ? '8db76a9993ca32755d1e87a083b2371aa91ef5bd203765b694bae9e881b73593'
    : (approval?.outputSha256 as Record<string, string> | undefined)?.[path];
  const actual = createHash('sha256').update(await readFile(`public${path}`)).digest('hex');
  if (!expected || actual !== expected) throw new Error(`Missing media approval or hash mismatch: ${path}`);
  return embedded(`public${path}`, mime);
}

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

const [sword, helmetPhoto, portraitPhoto, actionPhoto, displayFont, bodyFont] = await Promise.all([
  approvedImage(mark, 'image/png'),
  approvedImage(helmet, 'image/webp'),
  approvedImage(portrait, 'image/webp'),
  approvedImage(action, 'image/jpeg'),
  embedded('node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2', 'font/woff2'),
  embedded('node_modules/@fontsource/dm-sans/files/dm-sans-latin-600-normal.woff2', 'font/woff2'),
]);

const photo = (src: string) => `<img class="photo" alt="" src="${src}">`;
const brand = `<img class="mark" alt="" src="${sword}">`;
const eyebrow = (text: string) => `<p class="eyebrow">${escapeHtml(text)}</p>`;
const headline = (lines: string[]) => `<h1>${lines.map(escapeHtml).join('<br>')}</h1>`;
const footer = (path = '') => `<footer>${host}${path}</footer>`;
const details = (text: string) => `<p class="details">${escapeHtml(text).replaceAll('\n', '<br>')}</p>`;
const statsMarkup = (items: Array<[string, string]>) => `
  <dl>${items.map(([label, value]) =>
    `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`
  ).join('')}</dl>`;

const statLines: Array<[string, string]> = [
  ['Total yards', numberFormat.format(seniorSeasonTotals.yards)],
  ['Total touchdowns', numberFormat.format(seniorSeasonTotals.touchdowns)],
  ['Passing yards', numberFormat.format(seniorSeason.passing.yards)],
  ['Passing TD', numberFormat.format(seniorSeason.passing.touchdowns)],
  ['Rushing yards', numberFormat.format(seniorSeason.rushing.yards)],
  ['Rushing TD', numberFormat.format(seniorSeason.rushing.touchdowns)],
  ['Completion rate', `${seniorSeason.passing.completionPercent}%`],
  ['MaxPreps passer rating', String(seniorSeason.passing.passerRating)],
];

const horizontal = (image: string, caption: string, title: string[], subheading: string, path?: string) => `
  ${photo(image)}
  ${brand}
  <div class="copy">${eyebrow(caption)}${headline(title)}${details(subheading)}</div>
  ${footer(path)}
`;

const vertical = (image: string, caption: string, title: string[], body: string, path = '/recruiting') => `
  ${photo(image)}
  ${brand}
  <section>${eyebrow(caption)}${headline(title)}${body}</section>
  ${footer(path)}
`;

const social = 'artifacts/signing-day/social';
const publicSharing = 'public/media/sharing';
const outputs = [
  [`${publicSharing}/homepage-og.jpg`, 1200, 630, 'wide homepage',
    horizontal(helmetPhoto, `${profile.name} · QB ${profile.number}`, ['MAKE THEM', 'REMEMBER.'], profile.school)],
  [`${publicSharing}/recruiting-og.jpg`, 1200, 630, 'wide recruiting',
    horizontal(portraitPhoto, 'Recruiting profile', profile.name.toUpperCase().split(' '), `${identity}\n${profile.school}`, '/recruiting')],
  [`${social}/x-header.jpg`, 1500, 500, 'wide header',
    horizontal(helmetPhoto, `${profile.name} · QB ${profile.number}`, ['MAKE THEM', 'REMEMBER.'], profile.school)],
  [`${social}/profile-image.jpg`, 1080, 1080, 'avatar', photo(portraitPhoto)],
  [`${social}/senior-season-stats.jpg`, 1080, 1350, 'vertical stats',
    vertical(actionPhoto, `${profile.name} · ${profile.school}`, [`${seniorSeason.year} SENIOR SEASON`], statsMarkup(statLines))],
  [`${social}/recruiting-resume.jpg`, 1080, 1350, 'vertical resume',
    vertical(portraitPhoto, 'Recruiting profile', [profile.name.toUpperCase()],
      details(identity) + details(profile.school) +
      statsMarkup(statLines.slice(0, 2)) + eyebrow('Film and recruiting inquiries'))],
  [`${social}/all-district-verification-preview.jpg`, 1080, 1350, 'vertical review',
    vertical(helmetPhoto, `${profile.name} · ${profile.school}`, [`${seniorSeason.year} HONORS`],
      details('Award verification pending') + eyebrow('Owner review only'), '')],
  [`${social}/senior-season-film-cover.jpg`, 1280, 720, 'wide film',
    horizontal(portraitPhoto, 'Final Football 1 Edition', ['THE SENIOR', 'SEASON.'], `${profile.name} · ${profile.school}`, '/football-1')],
] as const;

const css = `
@font-face{font-family:Barlow;src:url(${displayFont});font-weight:600}
@font-face{font-family:DM;src:url(${bodyFont});font-weight:600}
*{box-sizing:border-box}
html,body{width:100%;height:100%;margin:0}
body{position:relative;overflow:hidden;background:#09090d;color:#f5f3f8;font-family:DM,sans-serif}
h1,p,dd{margin:0}
h1{font:600 136px/.78 Barlow,sans-serif;letter-spacing:-.025em}
.mark{position:absolute;z-index:2;width:90px;height:90px;top:34px;right:42px}
.photo{position:absolute;display:block;object-fit:cover;filter:grayscale(1)}
.wide .photo{height:100%;width:65%;right:0;object-position:center 41%;mask-image:linear-gradient(90deg, transparent, #000 41%)}
.homepage .photo,.header .photo{object-position:center 80%}
.wide .copy{position:absolute;inset:auto 5% 22%;z-index:1}
.eyebrow,footer{font-size:19px;letter-spacing:.16em;text-transform:uppercase;color:#ac7cff}
.eyebrow{margin-bottom:23px}
.details{font-size:24px;margin-top:27px}
footer{position:absolute;z-index:1;bottom:7%;left:5%;color:#f5f3f8;letter-spacing:.135em}
footer::before{content:'';display:block;width:38px;height:2px;background:#ac7cff;margin-bottom:16px}
.header .copy{left:19%;bottom:17%}
.header .mark{right:7%;top:6%}
.header h1{font-size:114px}
.header footer{display:none}
.header .photo{width:60%;object-position:50% 42%}
.avatar .photo{width:100%;height:100%;object-position:50% 38%}
.vertical,.vertical section{background:#09090d}
.vertical .photo{width:100%;height:69%;top:0;object-position:center 30%}
.vertical .mark{top:45px;right:50px;width:124px;height:124px}
.vertical section{position:absolute;left:0;bottom:0;width:100%;padding:42px 66px 120px;border-top:2px solid #ac7cff}
.vertical h1{font-size:91px}
.vertical .details{font-size:34px}
.vertical footer{left:66px;bottom:4%;font-size:23px}
.vertical footer::before{display:none}
.vertical .eyebrow{font-size:24px}
.vertical .details + .details{margin-top:8px}
.stats .photo{height:58%;object-position:50% 33%}
dl{margin:35px 0 0;display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
dl div{border-top:1px solid #5b5564;padding-top:10px}
dt{font-size:21px;color:#d4d0d9}
dd{font:600 65px/.95 Barlow,sans-serif;margin-top:7px;color:#f5f3f8}
.resume .photo{object-position:50% 52%}
.resume dl{grid-template-columns:repeat(2,1fr);margin-bottom:34px}
.resume .eyebrow:last-child,.review .eyebrow:last-child{margin:24px 0 0}
.review .photo{object-position:50% 65%}
`;

const browser = await chromium.launch({
  executablePath: process.env.ZK17_CHROMIUM_EXECUTABLE,
  args: ['--no-sandbox'],
});
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const [path, width, height, classes, markup] of outputs) {
    await mkdir(dirname(path), { recursive: true });
    await page.setViewportSize({ width, height });
    await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><style>${css}</style><body class="${classes}">${markup}</body></html>`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, (image) => image.decode()));
    });
    await page.screenshot({ path, quality: 91 });
    console.log(`${width} × ${height}  ${path}`);
  }
} finally {
  await browser.close();
}
