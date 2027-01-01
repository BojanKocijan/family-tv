# Family TV — Google TV experience (design pilot)

A public, standalone interaction prototype of the Family TV guide. The familiar TV-first layout is expressed in a distinct BK Charterline-inspired dark Neo Deco visual direction: warm ivory/gold contrast, heavy editorial type, adjacent-glyph shadows, expressive numbered topic panels, low-motion feedback, readable schedule rows, and conspicuous D-pad focus.

## Try it
Open `index.html` in a browser. Choose TV vodič for a grid or Pregledaj for the dark, streaming-service-style hero and horizontal category rails. Use arrows, Enter, and Escape; the mouse is also supported. The prototype uses **fictional illustrative programme titles/times** and 15 example source entries, not a live schedule. The official source button opens only the provider's published page, never its raw video transport. No content is fetched until a user chooses to open an official source.

## Architecture proposed for the next implementation
- Google TV / Android TV only; no Titan OS.
- Local native Media3 player for eligible M3U/HLS; XMLTV programme guide from the existing public catalogue and documented schedule sources.
- Official player/embed if the service permits and supports it. Otherwise Android deep link to the original app/site. No bypass of access restrictions, advertisements, regional restrictions, subscription, DRM, or login.
- TV-first arrow/OK/Back interaction, current playback preview, guide, group switching and favourites.
- Optional "Za tebe": future separately authorized interest-only contract from a person's private My Life, with evidence and source diversity supplied by Dva puta, jedna odluka. No personal data, profiles, credentials, API tokens, backend connections, or cross-repository sharing in this pilot. Example topic labels are generic test fixtures.
- A signed APK pilot on two physical Google TV devices is required before recommending installation or distribution. Do not copy private user information into this public repository.

## Verification
Local Chromium on 1920×1080 and 1280×720. Verified channel selection with D-pad equivalent, schedule focus, Enter source dialog, exact public source link, favourites, group filtering, date/time paging, topic demo, four horizontal browse rails with 22 placements, D-pad focus and source dialog, no page errors, no horizontal overflow. Reduced-motion styling included. This is a browser UI prototype only, not a packaged native APK, actual TV playback, verified EPG, live news, or connected personalization.

Test with Node.js and Playwright installed: `node test-preview.cjs` (Chromium must be installed via Playwright). The optional screenshot files are written to the system temporary directory.
