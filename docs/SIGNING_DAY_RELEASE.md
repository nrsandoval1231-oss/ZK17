# ZK17 Signing Day release

December 2, 2026 · Review branch based on production main at `277af05`.

The site uses the existing Next.js static export and Cloudflare Pages hosting. The seven production routes, robots.txt and sitemap were inspected during the baseline. The recruiting route previously used the documentary as its film destination, showed six individual stat rows and published an unqualified commitment status. The approved quarterback reel was already available separately under `/highlights/`.

## Owner review

- Confirm the current recruiting or commitment status and any active opportunities. The résumé describes documented historical offers and routes current-status questions to the approved inquiry mailbox.
- Supply dated current height and weight, plus GPA with the grading scale and permission to publish it. Share academic details with coaches through the inquiry path while public fields await confirmation.
- Supply the exact official All-District award notice and wording before publishing the award or its graphic.
- Confirm Team Sports Agency’s current representation scope and the destination for media requests. The site uses the previously approved general mailbox and agency contact page, with distinct email subjects. Direct contact information and representation claims require owner approval.
- Supply the direct public 2026 Anna Hudl highlight video URL when available. The linked Anna Hudl profile is owner-confirmed. Open it on a logged-out phone and confirm it plays the Anna senior reel. The approved website reel and direct MP4 provide public evaluation access.
- Confirm the owner-approved TikTok handle is still current. Review the recruiting profile correction report before contacting third-party platforms.
- Review the social graphics on the intended platforms, then update profiles and pin the chosen copy after the site is live.

## Publishing

1. Review the GitHub pull request, verification report, screenshots and validation results. Confirm the documentary, portrait crops, logos and share graphics.
2. In the existing Cloudflare Pages deployment, run the production export with `SITE_URL=https://zephyrkreye.com PUBLIC_RELEASE=true PREVIEW_MEDIA_MODE=false npm run build`. Publish `out/` only after approving the pull request and production release.
3. On the custom domain, verify the home, recruiting, film and contact routes in a logged-out mobile browser. Open the reel and direct MP4, check the three inquiry links without sending any messages, and verify the two social preview images.
4. In the existing Google Search Console property for `zephyrkreye.com`, submit `https://zephyrkreye.com/sitemap.xml` under **Sitemaps**. Inspect the home page, `/recruiting/` and `/highlights/` with **URL Inspection → Test Live URL**. Confirm indexing is allowed and the declared canonical uses the HTTPS custom domain, then use **Request Indexing**. Check the shared URLs in the Page indexing report after Google processes the requests.
