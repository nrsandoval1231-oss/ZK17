# ZK17 — official site

Zephyr Kreye’s official ZK17 site uses a Next.js static export. The cinematic homepage, senior-season documentary, recruiting reel and recruiting résumé have separate routes.

For the current release candidate, see the [Signing Day release checklist](docs/SIGNING_DAY_RELEASE.md), [athlete verification and correction report](docs/signing-day-verification.md), and [media inventory](docs/SIGNING_DAY_MEDIA.md).

## Requirements

Node.js 20.9 or newer and npm.

## Local development

```sh
npm install
npm run dev
```

## Checks and export

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run e2e
```

`npm run build` creates the static site in `out/`. The browser suite uses Playwright and requires its Chromium browser (`npx playwright install chromium`). Tailwind CSS 4 is available alongside the authored styles. Cloudflare Pages alias headers in `public/_headers` send `noindex`. The custom production domain uses canonical URLs, a sitemap, an allow rule in robots.txt, Person structured data and approved-photo Open Graph images.

## Content and evidence

Edit `content/site.ts`. Keep content records typed. An item is publicly eligible only when verified, published, and accompanied by a source and source date. Media additionally requires approved rights and an actual local source. Highlights also require a published media asset. Stats require a positive season and game count. Social destinations must use HTTPS. The current commitment field stays unset until the owner confirms it. Commitment reveal is disabled by default; its announcement file stays null until a publicly approved announcement is supplied. Never add private commitment information to public source.

The `previewPhotos` model holds responsive crops. Review mode labels pending media. The production export checks the owner approval manifest and verifies the source and output hashes of distributed derivatives. Use `PUBLIC_RELEASE=true PREVIEW_MEDIA_MODE=false` for a release build. The audit preserves the approved production crops and rejects missing, changed or unapproved derivatives.

Use `node scripts/optimize-media.mjs <approved-original-path> <lowercase-slug>` for a local raster photo. It writes AVIF and WebP responsive variants, respects EXIF orientation, preserves aspect ratio, never upscales, and strips source metadata. Regenerate the approved-photo site cards and social exports with `node --import tsx scripts/generate-signing-day-social.mts`. Place authorized original assets under `public/media/` and reference the local path. Do not use screenshots, external athlete photography, or generated people. For approved film, add a verified video record with `kind: 'video'`, a local MP4 `src`, approved rights, source metadata, and optional local poster path. The Film Room modal will use the native player and provides keyboard Escape dismissal. Set explicit width/height and useful alt text when adding photos.

Fonts are self-hosted via `@fontsource` (Barlow Condensed and DM Sans); their packages carry OFL licensing.

## Preview

The build creates static files locally. Use the [release checklist](docs/SIGNING_DAY_RELEASE.md) and obtain owner approval before publishing them.

## Road to State

`/playoffs/` adds Anna HQ, the six-round road, the complete 64-position/63-game UIL 5A Division II bracket, four regional selectors, state stage, accessible list view and hash-linked Game Center. Unknown teams/results remain pending; Anna's 2026 alignment is verified without implying playoff qualification.

Data: `content/playoffs/verified.json`. Run `npm run playoffs:validate`, `npm run playoffs:retrieve`, or `npm run playoffs:update -- apply /path/to/reviewed-observation.json`. Source retrieval never automatically publishes scores. See [data workflow and source inventory](docs/PLAYOFFS_DATA.md). The exact owner Anna logo is now integrated byte-for-byte; the canonical mockup remains required for final visual acceptance and public release. No substitute artwork is used.

## Builder handoff

[STATE.md](STATE.md) · [MISSION.md](MISSION.md) · [AGENTS.md](AGENTS.md) · [CLAUDE.md](CLAUDE.md) · [MEMORY.md](MEMORY.md)

[PRODUCT.md](PRODUCT.md) · [SIGNING_DAY_RELEASE.md](docs/SIGNING_DAY_RELEASE.md) · [DESIGN.md](DESIGN.md)
