# Small mornings — Sprint 1 demonstration

Three static pages and a reusable pageview tracker, published at
https://guneettt.github.io/cmput393-demo-site/.
Analytics dashboard: https://guneet-dryrun.cmput393.dev/.
Source backend: https://github.com/cmput393-portfolio/w27-guneettt-project.
MIT licensed. This repository contains only public static assets and documentation.

## Reproduce publication as a student

1. In your personal GitHub account, create a new public repository. Do not overwrite
   an existing repository. Clone it locally.
2. Copy index.html, walks.html, notes.html, style.css and tracker.js to its root,
   together with LICENSE and .nojekyll. Keep backend code, databases, tokens and
   private agent records out of this repository.
3. Set data-endpoint on all three script tags to your HTTPS collector's
   /api/v1/events endpoint. This site uses
   https://guneet-dryrun.cmput393.dev/api/v1/events and site ID small-mornings.
4. Commit and push main. Open Settings → Pages → Build and deployment.
   Select Deploy from a branch, main, /(root), then Save. Personal repository
   ownership supplies the normal permission needed to change this setting.
5. Wait for the Pages build. Use the URL GitHub displays; a project site normally
   lives at https://YOUR-ACCOUNT.github.io/YOUR-REPOSITORY/. Keep relative asset
   and navigation links so the repository subpath works. No custom domain needed.
6. Visit Home → Walks → Notes. In browser developer tools, verify each collector
   POST returns 200 with {"accepted":1}; cross-origin JSON requests require CORS.
   Select today's UTC date in your dashboard to verify new pageviews. Keep test
   events outside historical fixture dates, and retain them.

GitHub instructions:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Tracker behavior and reuse

Include tracker.js once per document with defer, data-site-id and data-endpoint.
localStorage key cmput393:visitor:SITE-ID persists an opaque visitor UUID per
browser/origin. Each document load generates a fresh event UUID and UTC timestamp.
Only pathname is collected; query/fragment are omitted. Same-origin referrers
become null; external referrers use the browser-provided document.referrer, which
may be shortened or absent under browser policy. One JSON array-of-one is sent
using fetch with CORS, credentials omitted and keepalive. There is no retry or
queue. Storage/API/delivery failures warn without interrupting the website.

For local static preview: python3 -m http.server 8000 --bind 127.0.0.1.
The checked-in endpoint is live: visiting the preview sends real events. Use a
separate local backend and replace the endpoint before isolated testing.

The collector is IPv6-hosted. This student's Mac needs Cybera VPN and an existing
local hosts mapping to reach it; Pages itself is publicly hosted by GitHub.
Loading Pages does not alone prove collector reachability from another network.
