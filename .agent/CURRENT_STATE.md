# ZK17 project state

## Senior Season Phase 2 (2026-11-29)

Branch `feat/senior-season-phase2`, based on `cfcd55d`, adds the final 13-game statistics, an owner-approved nine-photo homepage gallery, and Film and Highlights page updates. The recruiter MP4 was exported separately from existing local footage and verified as 5,400 H.264 frames at 1280 × 720. The approved longer website feature is wired to the existing public media filter and awaits a cleared cut. The Hudl athlete account can view team film. Coach Parr or another team admin must export it. Original Argyle, Cooper, BuzzPhotos and Colton Roper assets are pending. No production change was made in this branch.

## Historical production release notes

## Playoff data refresh (2026-11-08)

Branch `fix/playoff-data-refresh` is being prepared from current `main`. Local preview build passed with `PREVIEW_MEDIA_MODE=true PUBLIC_RELEASE=false`; `npm run playoffs:validate` validated 63 games/32 observations; typecheck passed. Local page render confirms Anna 10-0 overall, 8-0 district, 438-224 points, Nov 6 56-31 result, and scheduled The Colony game Nov 13 at 7:30 PM CT at Coyote Stadium. Production build with `PUBLIC_RELEASE=true PREVIEW_MEDIA_MODE=false` stops at `canonical owner mockup is still missing`; preserve gate, do not deploy production until owner mockup is supplied. PR #17 is open on current main; Cloudflare preview is deployed. Astra review found a nonblocking hardcoded date, now sourced from the data. After scoped re-review and branch checks, merge if clean; production deploy remains blocked by missing mockup.

## Current production release (2026-11-08)
PR15 merged at `93c0f6406525d01696e83b96246900a6bfdcc522`; its Cloudflare production build stopped at the existing public-release gate because `content/playoffs/brand.json` has `mockupPath:null`. Follow-up PR16 merged at `b905169b66e70b2592f629c6273a48e918f105cf`, fixing Windows direct-invocation detection so local builds enforce the same gate as Cloudflare. Live `https://zephyrkreye.com` returns 200 but the new montage asset returns 404; the current feature is not live. Both live MP4 byte-range requests still return HTTP206. Cloudflare production branch remains `main`, with release build and range-worker preparation configured. To finish, obtain the canonical owner Road to State mockup and set its verified path; rerun the public build and verify the `main` deployment. Packet `.agent/PACKET-HERO-MONTAGE.md`.

PR #11 squash merged at 2026-11-03T01:59:53Z. Deployed source: 2b788fcf6e70a3706b47fd325e014da9aea25fc1. Cloudflare production deployment: a8a5f16c-4444-40eb-a8da-99606c98c479. Live: https://zephyrkreye.com/. Local checkout is main at the deployed merge commit.

Validation: 60 scrolling E2E checks passed before release; independent Astra release review passed 8 WebKit checks. Live production forward/reverse GSAP pin/header behavior passed on desktop Chromium, mobile Chromium, and iPhone-sized WebKit without page errors or horizontal overflow. Production 200-frame p95: desktop20.3ms, mobile Chromium17.8ms, WebKit49ms; WebKit7 frames exceeded50ms. Prior baseline comparison showed no regression. Physical iPhone and sustained hardware60fps are unverified.

Production desktop/mobile controls checks passed: removed prompts/buttons absent, active underline, mobile menu focus/Escape, playoff region controls. Initial supplemental control script used the wrong case-sensitive accessible name PREVIOUS; corrected to actual Previous bracket section and reran successfully. No product changes were needed.

Live Hudl playback advanced on desktop/mobile WebKit; desktop fullscreen entered iframe. All seven checked routes HTTP200 with production canonicals and no noindex header. Original image assets byte-match local build. CSS chunks differ between existing Cloudflare Turbopack and local webpack builds, so byte parity is not claimed; live rendered controls were verified.

Post-deploy receipts and scripts are in .agent/evidence/release-scroll/ (local, not committed). Earlier unrelated untracked evidence retained. No further product work pending.

## iPhone jitter follow-up
Owner reports physical iPhone jitter despite prior browser checks. Branch fix/iphone-cinematic-scroll based on deployed2b788fc. Scope: investigate native scroll pin, toolbar geometry, late decode refreshes and compositor cost; retain approved scene and desktop behavior. Single Luna builder owns tightly coupled hero lifecycle/styles/tests; separate Astra will review. Lead gathers effect-isolation baseline. Acceptance: native mobile scroll with stable geometry across toolbar changes, forward/reverse/rotation/reduced-motion passing, no overflow/errors; deploy DEV for physical-phone owner validation before claiming resolved. Prior release report retained above.

## Repair ready for DEV phone retest
Final source reviewed by independent Astra; no unresolved material findings. Lead build/typecheck/lint pass, unit62pass. Integrated67pass plus1artifactcleanupfailure; affected case isolated rerun1pass. Independent12browserchecks+6earlyloadprobes pass. Evidence .agent/evidence/iphone-scroll/QA.md and review.md. Desktop behavior, rotation/reducedmotion/anchors retained. Physical-iPhone symptom not yet confirmed fixed; publish DEV and open PR, keep production2b788fc unchanged pending owner retest.

DEV deployed product35379f0 as78c08eb7, immutable https://78c08eb7.zk17-review.pages.dev; alias https://cinematic-opening-dev.zk17-review.pages.dev. Live desktop/WebKit startup/rotation/forwardreverse/nooverflow/noerrors pass; preview noindex verified. PR12 https://github.com/nrsandoval1231-oss/ZK17/pull/12. Production unchanged2b788fc. A live script rotation-settlement false negative was diagnosed and corrected, no additional product edit. Await owner physical iPhone swipe retest before merge/release. Evidence in iphone-scroll/QA.md.
