# Intent — Family TV web player

Approved-by: Bojan Kocijan — explicit Family TV Intent #8 approval on 2027-01-02; scope: Intent only.
Issue: [#7](https://github.com/BojanKocijan/family-tv/issues/7). Owner selected web player as next implementation priority.

## Problem
The merged #3/#5/#6 TV designs are static local UX demos, not a production player, APK, or live EPG. Family TV needs a real browser entry point for ordinary TV viewing on desktop/laptop/tablet/mobile, independent of My Life and Political Multiverse, with the same visual identity and data model as the eventual Google TV app.

## Outcome
- A local working web player with guest access, familiar guide (EPG by default), channel list, country filters, search/favorites, category-based theatrical Browse, fullscreen playback and accessible keyboard/mouse/touch controls. Use the approved dark marine/Neo Deco, chrome-blue accents, typography, glass overlay and footage/art treatment. Adapt layouts to screen size; no inaccessible TV-sized dialogs on small browsers.
- Reuse the shared channel/catalogue and EPG resolution contracts, explicit source provenance, and per-country settings. Distinguish public catalogue candidates, official watch-page routes, authorized native direct-stream sources and missing or stale EPG. Do not claim all 81 legacy streams or 688 discovery candidates are legally playable. Actual native playback only for explicitly verified legal browser-compatible sources; offer official watch page when indicated. Never proxy to evade rights, CORS, geography, DRM or account restrictions.
- First verify actual browser media playback, start/stop, mute, volume, fullscreen, source change, failure recovery and safe unavailable states with a local synthetic/cleared media fixture. No unauthorized broadcaster audio/video requests. Browser HLS/DASH support and CORS/DRM capabilities must be assessed in Spec against current primary docs and permissions; no paid SDK.
- Full-screen Add/Edit playlist flow adapted to browser, optional phone pairing later for TV. Start with clearly synthetic authorized inputs; no real stored credentials, private URLs/tokens, or automatically synced secrets; actual authenticated providers require separate approved security and source admission tests. Default public country catalogue is available without an account. No paywall implemented in this phase.
- Exactly one optional Moj kanal 00 contains rotating demo news, weather, travel, sport/culture and approved personal categories; no separate news channels. No paid generation/lip-sync, real mail or stored private data. Existing My Life and Multiverse consent model remains future separate integration; guest TV never needs either.
- Keep web and Google TV platform-neutral contracts aligned, yet no Android APK or hardware compatibility claim until separately tested.

## Constraints
Use existing project and approved assets. No extra paid services, AI API calls, new database, hosting upgrade, paid credits, subscription or public deployment. Backend, account/pairing, live metadata, provider credentials and ad/premium implementation remain separately authorized. No real playlist/copyrighted-media acquisition or EPG feed without verified distribution/metadata rights. Do not change legacy public M3U as part of this intent; report audit exceptions without hiding them. Do not change the existing TV prototype's behavior unnecessarily. No runtime changes from this Intent. Owner separately approves Spec and Plan and performs merge. Test through actual browser entry point and report limitations.

## Open questions for Spec
Choose supported browser playback implementation; route/project structure; authorized fixture and permitted-source admission; exact keyboard, touch and responsive flow; device-local storage and privacy boundaries; free-tier scope versus later subscriptions. Set measurable browser acceptance criteria (mobile, tablet, desktop and TV layout, real playback controls with fixture, network safety and fallback) and no paid calls.
