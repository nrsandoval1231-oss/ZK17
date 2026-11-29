# Acquisition report

Research cutoff: November 29, 2026. The library contains **11 physical files totaling 23,298,891 bytes** (22.22 MiB).

| Media | Files | Bytes | Coverage |
| --- | ---: | ---: | --- |
| Photographs | 10 | 4,930,623 | Nine previously approved, owner-supplied Instagram stills and one approved on-field image from ZK17. Six games have probable stills. One still is classified as team context and one has an unresolved event. |
| Cinematic video | 1 | 18,368,268 | Frisco on October 2. Owner-approved TeamSportsU color edit, 512×640 H.264 at 30 fps, 42.2 seconds, with embedded AAC. |
| Full-game video, raw clips and standalone audio | 0 | 0 | Source leads exist. Authorized originals and audio clearance remain outstanding. |

All 11 files were copied byte-for-byte from the same public GitHub repository. The archive adds paths to existing Git blobs and preserves the current website copies. It includes no new third-party downloads. This scope follows the exact-file publication approvals already in the repository. Derivative-film and music clearance remain open. See the [November photo approvals](../../content/media-approvals.json), [photo provenance](../../docs/PREVIEW_MEDIA_MANIFEST.json), [original film approval](https://github.com/nrsandoval1231-oss/ZK17/blob/6fe5f2453e8a4061815e345e1e3479897eb72312/content/site.ts) and the [creator's Frisco post](https://www.instagram.com/reel/DeBLTm_xdWT/).

## Tests and source coverage

| Tool or source | Observed result |
| --- | --- |
| GitHub connector and Git transport | GitHub returned push access and public visibility. Git fetched current main, materialized the published media blobs and pushed the first batch. The public domain request for the owner on-field JPEG returned HTTP 403 in the shell. Git supplied and verified the exact approved bytes. |
| vidIQ | Returned YouTube matchups, durations and uploader metadata for CFN, TXFBLIFE and opponent media. It also found Instagram reels and TikTok carousels. Its restricted trending-X query returned no matches. Paid search quota was exhausted before the final Dave Campbell channel check. Metadata is evidence of discovery only. |
| TinyFish | Read ZK17, the athlete's and team's X accounts, Instagram profiles and captions, MaxPreps player statistics, the Abilene ISD broadcast page and NFHS pages. Returned post and player-embed links. The Hudl player and tested Instagram reels showed playback errors. Rejected unrelated YouTube IDs surfaced by search. |
| Firecrawl | Read ZK17 image links and indexed playoff social highlights. Search and scrape returned URLs and captions. Original-quality files and third-party redistribution grants were not established through the service. |
| Public web search | Checked the school schedule, UIL listings, opposing teams, YouTube, Instagram, X, TikTok, Hudl, NFHS, MaxPreps, TXFBLIFE, BuzzPhotos, SportsDay, Prep Redzone and local media. Match-level leads exist for all 13 games and the separate scrimmage. Full social and teammate post histories remain incomplete. |
| Local Chromium and yt-dlp | Chromium 154 via Playwright could not connect to tested Hudl, YouTube and Instagram pages through the workspace tunnel. yt-dlp 2026.11.23 was installed temporarily and reported HTTP 403 on a YouTube metadata-only request. No authentication or platform restrictions were bypassed. |
| Google Drive and Apify | Connected Drive searches for the athlete and project returned no files. No Apify connector was exposed. |
| FFprobe, FFmpeg and image decoding | Probed stream metadata and decoded the full retained MP4. All ten JPEGs decoded at native resolution. Reviewed individual images and a timed contact sheet of the Frisco edit to confirm identity, team and game evidence. |
| Git LFS | Version 3.6.1 is installed and path-scoped patterns resolve as expected. GitHub's billing usage request returned Forbidden, so account-specific capacity and bandwidth could not be verified. No new LFS objects or billable transfers were initiated. The existing 18 MB video blob is explicitly exempted. |

## Deduplication and editing

SHA-256 checks found 11 distinct files and matched each one to its same-repository source and approval. Pairwise 64-bit perceptual hashing of all ten photographs found no pairs within a Hamming distance of eight. Visual comparison of the 42.2-second color edit and the 34.2-second monochrome edit found overlapping Frisco action and reaction footage. The color version retained more footage at the same resolution and was the only video imported. The creator's Instagram version and alternate VYPE postings are tracked as sources, with duplication risk recorded in the shortlists. No new audio, frames, clips or recompressed media were committed.

The cinematic CSV has 30 ranked entries, including four reviewed windows from the Frisco edit, ten stills and 16 acquisition leads. The recruiting CSV has 25 ranked entries, including one reviewed local sequence and 24 reported plays with source footage and frame verification still pending. Timecodes are source-relative and use `MM:SS.mmm`. Local windows are suggested edit ranges. The offense media-day window follows uploader chapter markers. Game clocks occupy a separate column. Blank in/out fields mean an exact source window remains unverified.

The complete 2026 schedule and coach-entered season totals are recorded. The archive still falls short of the media targets and both completed films. The [permissions register](missing-media.md) identifies the exact deliverables that remain blocked on files, clearance or source confirmation.
