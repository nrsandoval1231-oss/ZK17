# Signing Day media

## Sharing files

The Open Graph JPEGs are website assets. The six graphics under `artifacts/signing-day/social/` are export files for the owner's review and use. Photos are treated in monochrome and the graphics use the site's Barlow Condensed, DM Sans, near-black, off-white and lavender. The source photographs and film files are preserved.

| Deliverable | Size | File |
| --- | --- | --- |
| Homepage Open Graph | 1200 × 630 | [Homepage OG](../public/media/sharing/homepage-og.jpg) |
| Recruiting Open Graph | 1200 × 630 | [Recruiting OG](../public/media/sharing/recruiting-og.jpg) |
| X header | 1500 × 500 | [X header](../artifacts/signing-day/social/x-header.jpg) |
| Universal profile image | 1080 × 1080 | [Profile image](../artifacts/signing-day/social/profile-image.jpg) |
| Senior season statistics | 1080 × 1350 | [Season statistics](../artifacts/signing-day/social/senior-season-stats.jpg) |
| Recruiting résumé | 1080 × 1350 | [Recruiting résumé](../artifacts/signing-day/social/recruiting-resume.jpg) |
| All-District artwork for owner review | 1080 × 1350 | [Honors preview](../artifacts/signing-day/social/all-district-verification-preview.jpg) |
| Senior season documentary cover | 1280 × 720 | [Documentary cover](../artifacts/signing-day/social/senior-season-film-cover.jpg) |

The honors preview contains the athlete portrait and a verification-pending label. Obtain the original 2026 award notice from Anna High School or the district, confirm its exact wording, then update the artwork for release. The résumé graphic routes film and recruiting inquiries through the website. Measurables, GPA and current availability remain pending confirmation.

## Source inventory

| Source | Used for | Authorization evidence |
| --- | --- | --- |
| [Helmeted number 17 portrait](../public/media/arrival-706.webp) | Homepage OG, X header, honors preview | Owner manifest, November 7, 2026 |
| [Sideline portrait](../public/media/portrait-706.webp) | Recruiting OG, profile image, résumé and documentary cover | Owner manifest, November 7, 2026 |
| [On-field owner-supplied photograph](../public/media/on-field-owner-2026-10-16.jpg) | Season statistics | Owner manifest, November 7, 2026 |
| [Official transparent ZK17 sword monogram](../public/brand/zk17-monogram-512-v2.png) | All editorial layouts | [Brand provenance](BRAND.md) |
| [Canonical athlete record](../content/site.ts) | Identity and published season figures | [MaxPreps season statistics](https://www.maxpreps.com/tx/anna/anna-coyotes/athletes/zephyr-kreye/football/stats/?careerid=ns0up151d9jp9) |

The [owner media approval manifest](../content/media-approvals.json) records the source and derivative hashes. To regenerate the graphics from the repository root with Playwright Chromium installed, run `node --import tsx scripts/generate-signing-day-social.mts`. Set `ZK17_CHROMIUM_EXECUTABLE` to an absolute binary path to use system Chromium. The generator verifies source image approval and hashes before rendering. It reads identity and published statistics from the website's canonical record.

## Film inventory and access

- [2026 QB Recruiting Reel](https://zephyrkreye.com/highlights/) is the owner-approved website export from Hudl Cut V4 and the site-hosted evaluation-film fallback. The [MP4](https://zephyrkreye.com/media/zephyr-qb-recruiting-reel.mp4) contains three minutes of 1280 × 720 H.264 video. Its source has no audio track. The owner confirmed the [Anna High School Hudl profile](https://www.hudl.com/profile/20145851/Zephyr-Kreye). The owner also confirmed the [direct Anna senior-season reel](https://www.hudl.com/video/3/20145851/6b0cb5c5a34d5238ebd1fb9d) as the primary film.
- [The Senior Season — Final Football 1 Edition](https://zephyrkreye.com/football-1/) is the 2:46.967 documentary. Its mobile and desktop H.264/AAC files and approved player posters remain byte-for-byte unchanged. The sharing cover is supplied separately.
- In a fresh Chromium iPhone 13 emulation context, both videos played from the baseline local static export using native controls and successful HTTP 206 byte-range requests. The production page HTML and film download links were identifiable through indexed public pages. The cloud network returned CONNECT 403 for production and Hudl, so production streaming and direct senior Hudl playback remain unverified.
- All eight JPEGs were visually inspected and measured at the listed pixel sizes after rendering. No external account changes were made.

The recruiting page embeds the MP4 published in Hudl’s player metadata as its first native video source. Hudl’s iframe returned a media playback error in the anonymous mobile lookup. The player also lists the approved site-hosted MP4, and the page provides separate links to both Hudl and the local reel.
