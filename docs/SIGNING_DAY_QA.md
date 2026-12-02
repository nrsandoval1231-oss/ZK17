# Signing Day release validation

Review date December 2, 2026. The live baseline was checked with an anonymous external browser service. The reproducible before screenshots were captured from the local release export of baseline commit `277af05`. The network policy blocked direct access from Chromium to the production domain and the remote screenshot storage. Local comparisons use static exports served with the repository's compression and video byte-range support.

## Production baseline

- The homepage and six dedicated routes returned HTTP 200. The retired `/film/` route returned 404. The sitemap listed the seven current routes and robots allowed crawling.
- The recruiting snapshot displayed a subset of the season stats and linked its film card to the documentary. The separate highlights page served the owner-approved 2026 recruiting reel. Both film page URLs and the MP4 content types were checked externally.
- All 49 baseline viewport and route combinations rendered without document overflow. Axe found a 4.34:1 contrast ratio for six recruiting stat captions at both audited widths, below the 4.5:1 requirement.
- The baseline unit suite passed 66 tests. A Playwright baseline comparison was stopped after the desktop and part of the mobile project to make capacity for release checks. It reported 66 passed, 36 failed, 4 skipped, 2 interrupted and 93 unrun. Existing failures included legacy Arcade controls, arrival choreography, editor control conventions and playoff interactions.

## Release checks

The 49 browser scenarios and visual evidence use candidate commit `12b757e`. Independent static checks on the subsequent metadata commit `39b467b` verified absolute canonicals, titles, descriptions, Open Graph and X metadata, locally exported sharing images, robots, sitemap and Person JSON-LD with the Anna Hudl profile. Parsed main-content HTML matched the visual candidate byte for byte on all seven pages. The later `ad37ec4` change disables speculative fetches for five recruiting links. The no-prefetch export passed the logged-out Pixel 7 Chromium and iPhone 13 WebKit recruiting checks again after that change. Final runtime commit `718f3bf` passed the seven-width recruiting sweep and its two axe scans again after the font fallback repair.

| CSS viewport width | Routes passed | Document overflow | Browser and first-view asset errors |
| --- | ---: | ---: | ---: |
| 375 px | 7 / 7 | 0 | 0 |
| 390 px | 7 / 7 | 0 | 0 |
| 430 px | 7 / 7 | 0 | 0 |
| 768 px | 7 / 7 | 0 | 0 |
| 1024 px | 7 / 7 | 0 | 0 |
| 1440 px | 7 / 7 | 0 | 0 |
| 1920 px | 7 / 7 | 0 | 0 |

The 14 axe scans at 390 and 1440 px recorded zero violations. The recruiting color-contrast failure from the production baseline cleared. Static checking resolved all 20 unique same-site links, including fragment targets and MP4 files. The [viewport evidence](../artifacts/signing-day/qa/viewport-results.json) includes individual route results and measured video playback positions.

The exact visual candidate passed 23 scoped Playwright checks across desktop Chromium, mobile Chromium and WebKit. The clipboard permission test was skipped in WebKit by design. They covered direct route loading, browser history, menu focus and touch targets, recruiting link and clipboard behavior, inquiry routing and both native film players. The broader comparison confirmed preexisting legacy test failures. A prior test looked for the old About documentary label. The updated expectation now passes with the current label and exercises back and forward history.

## Before and after screenshots

Both sets use a logged-out Chromium context with reduced motion. The after recruiting captures show the final runtime commit `718f3bf`. Captures show the initial viewport at 390 × 844 and 1440 × 1000. The film and portrait files retain the original approved imagery.

| Route | Before | After |
| --- | --- | --- |
| Homepage mobile | [390 px](../artifacts/signing-day/qa/before/home-390.webp) | [390 px](../artifacts/signing-day/qa/after/home-390.webp) |
| Homepage desktop | [1440 px](../artifacts/signing-day/qa/before/home-1440.webp) | [1440 px](../artifacts/signing-day/qa/after/home-1440.webp) |
| Recruiting mobile | [390 px](../artifacts/signing-day/qa/before/recruiting-390.webp) | [390 px](../artifacts/signing-day/qa/after/recruiting-390.webp) |
| Recruiting desktop | [1440 px](../artifacts/signing-day/qa/before/recruiting-1440.webp) | [1440 px](../artifacts/signing-day/qa/after/recruiting-1440.webp) |
| About mobile | [390 px](../artifacts/signing-day/qa/before/about-390.webp) | [390 px](../artifacts/signing-day/qa/after/about-390.webp) |
| Highlights mobile | [390 px](../artifacts/signing-day/qa/before/highlights-390.webp) | [390 px](../artifacts/signing-day/qa/after/highlights-390.webp) |
| Inquiries mobile | [390 px](../artifacts/signing-day/qa/before/nil-recruiting-390.webp) | [390 px](../artifacts/signing-day/qa/after/nil-recruiting-390.webp) |

## Recruiting and contact verification

The recruiting hero makes the identity, school, class, portrait, reported recruiting status and separate film and contact actions visible in the 390 × 844 initial viewport. The season statistics and CTAs are in the raw static HTML. The direct video supports HTTP byte-range access, and its recruiting and documentary video files match the production baseline in Git. The published Anna Hudl profile returned HTTP 200 anonymously. The 180-second approved local reel played in logged-out Pixel 7 Chromium and iPhone 13 WebKit emulation. The desktop and mobile documentary sources also advanced playback in Chromium. Recruiting identity, contact links, stats and direct MP4 links remained available with JavaScript disabled. Keyboard Tab after the contact jump reached the expected recruiting email action in both mobile engines. These original QA checks covered the site-hosted reel. The owner subsequently confirmed the direct Hudl reel as the primary film, and the site-hosted reel remains available as a fallback.

The three inquiry links use the same previously approved public agency address with Recruiting, NIL and Media subjects. The public agency contact page responded HTTP 200 and independently displays the same mailbox. The website uses mailto links and a provider contact link. No site-hosted contact form is present. Public links were inspected without triggering mail compose, submitting a third-party form or sending a message.

Anonymous checks reached the Anna Hudl profile, Rivals, MaxPreps, Prep Redzone, X, Instagram, the agency website and all eight independently checked recruiting evidence links. The lookup service could not verify TikTok anonymously. Preexisting external playoff links remain under the repository's playoff source-review workflow.

## Lighthouse lab measurements

Lighthouse 13.6.0 ran with Chromium 154. Numbers in the score column are performance, accessibility and SEO respectively.

| Export | Route and preset | Scores | LCP | CLS | TBT |
| --- | --- | --- | ---: | ---: | ---: |
| Baseline | Homepage mobile | 41 / 100 / 100 | 11.5 s | 0 | 6,670 ms |
| Visual candidate | Homepage mobile | 41 / 100 / 100 | 6.2 s | 0 | 2,890 ms |
| Baseline | Homepage desktop | 53 / 100 / 100 | 5.4 s | 0 | 380 ms |
| Visual candidate | Homepage desktop | 58 / 100 / 100 | 5.2 s | 0.006 | 310 ms |
| Baseline | Recruiting mobile | 74 / 96 / 100 | 1.5 s | 0 | 1,450 ms |
| Visual candidate | Recruiting mobile | 69 / 100 / 100 | 2.3 s | 0 | 3,260 ms |
| Baseline | Recruiting desktop | 85 / 96 / 100 | 0.6 s | 0.076 | 310 ms |
| Visual candidate | Recruiting desktop | 83 / 100 / 100 | 1.0 s | 0.021 | 370 ms |
| No-prefetch candidate | Recruiting mobile | 71 / 100 / 100 | 3.5 s | 0 | 870 ms |
| No-prefetch repeat | Recruiting mobile | 85 / 100 / 100 | 2.9 s | 0.193 | 80 ms |
| Final font-stable export | Recruiting mobile | 91 / 100 / 100 | 3.1 s | 0.007 | 200 ms |

The homepage scores reflect its full cinematic opening and preserve its established sequence. Candidate mobile recruiting's initial lab trace included speculative Highlights scripts. The no-prefetch candidate showed zero speculative Highlights requests. Its repeat exposed a delayed-font layout shift. The fallback heading wrapped and the two recruiting CTAs changed from two rows to one at 412 px, moving the portrait up by 108 CSS px. The targeted CSS repair uses a layout-matched local fallback and minimum CTA widths to reserve the same space until the approved Barlow Condensed face loads. Holding and releasing font requests on the final export produced zero vertical change in the hero, heading, CTA and portrait geometry at eight widths from 375 to 1920 px in both Chromium and WebKit. The final Lighthouse sample measured CLS 0.007.

## Measurement scope

Lighthouse results are throttled lab runs against a local export using Chromium. They can vary with host load, and the baseline and first candidate tables ran alongside browser automation. Treat these as load observations on the listed exports. The environment supplies neither field Core Web Vitals nor physical iOS testing. Emulated Safari uses Playwright WebKit on Linux. No search-ranking change was measured. An axe scan should be read together with manual keyboard and interaction checks.
