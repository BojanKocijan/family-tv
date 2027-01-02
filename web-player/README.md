# Family TV — web player pilot

Merged Intent #8, Spec #9, Plan #10. Local browser implementation, not packaged Android/Google TV APK or public release. The owner subsequently directed that all ordinary pilot/USB builds are **ad-free, no commercial integrations or payment gates**. Sponsor fixtures are only accessible in isolated localhost browser tests (`?sponsor-test=1`); normal entry has no ad display or user toggle, even when a test entitlement event is sent. No external AI calls or paid services.

## Run locally

From the repo root:

```sh
cd web-player
npm ci --ignore-scripts
npm run prepare:vendor
cd ..
python3 -m http.server 4891 --bind 127.0.0.1
```

Open `http://127.0.0.1:4891/web-player/`. The vendor script copies pinned Apache-2.0 HLS.js and its license from `node_modules`; no remote script/CDN. Chrome/Edge use Media Source Extensions; native HLS where supported. Decoder support varies by device, so actual playback tests matter. The player runs local footage only in this pilot. It does not host or provide movies, television programmes, IPTV subscriptions, credentials or paid content. Existing broadcaster watch links are explicit external actions; no raw provider stream is admitted here.

## What the UI supports
- Standalone guide and metadata of 81 existing catalogue entries (not 81 verified playable channels), country selection, search/favorites, simple A–Z/manual order/hide/custom-group controls; source metadata local to device; guide default-on with explicit missing/unknown provider status. Optional fictional demo programme details. No live EPG claim.
- Programme Browse category rails with existing approved local illustrations, Apps, full-screen demo list add/edit and public catalogue refresh. On explicit refresh fetch **only** the exact public repo M3U text, never any AV link; strict parse and bounded response, non-HTTP/credential URLs rejected, duplicate identities review, report added/removed/changed URL fingerprints, preserve favorites by stable identity. Network failure preserves the previous catalogue. Metadata URLs are not written to local storage, logs or public code beyond the existing public M3U; metadata fingerprints only. No unapproved URLs become playable. A successful response proves neither rights nor playback.
- Local M3U fixtures in Settings → TV lists: initial MP4, refreshed HLS transport, broken URL. Stable channel ID and favorite preserved across URL change; old source destroyed, missing URL reported and bounded recovery. Actual browser decoding, not simulated playback. HLS fixture is local finite VOD; it tests transport, not real live TV/DRM or a production stream.
- One demo Moj kanal 00, rotating travel/weather/news/science, timer fallback and device-local voice when a matching local Serbian/Croatian voice is available; choice of edition only after completion, cleanup on leaving. No actual personal feed, account, live news or mail.
- No advertising until explicit owner release approval, paid requests, data collection, backend, credentials, tracking, live providers, recordings, catch-up, multiview or PiP in this slice.

## Fixture provenance
All `media/demo.mp4`, `media/demo.webm` and `media/hls/*` are original **silent diagnostic test patterns** generated from the FFmpeg `testsrc2` source (320×180, 12fps, 8 sec); no recorded programme, music or third-party media. Reproduce with `./generate-fixtures.sh` (ffmpeg with libx264/libvpx-vp9). M3U files point to local test assets; `missing-test.mp4` intentionally does not exist. Reuse local artwork and licensed Archivo font from the approved TV prototype; no newly generated image/audio calls.

## Tests
With server running in one terminal, in another: `cd web-player; npm run test:unit; npx playwright install chromium; npm run test:browser`. Optional `CHROMIUM_PATH` and `SCREEN_DIR` environment values for local browser/captures. Test suite uses only local fixtures or intercepted synthetic metadata responses; no broadcaster AV request or real personal data. Existing Google TV UX remains untouched. `catalog-baseline.json` contains solely SHA-256 fingerprints of exact M3U source URLs and stable opaque encoded metadata IDs, from public list at main `4c970f2073c88ae2322571d355695ec3812d64bb`; parsing actual GitHub connector content yielded 81 entries, zero invalid/duplicate identities. Browser live raw-GitHub request timed out from this cloud environment (curl connection also timed out); fallback preserved catalogue. Actual home-network fetch and explicitly authorized live playback remain unverified. No claims of actual legal channel availability in NL. No automatic playlist substitution.

## Local verification, 2 Jan 2027
- Browser at 320/390/768/1024/1280/1920: actual decoded frame and advancing media time, play/pause, volume/mute, fullscreen enter/exit/fallback, source cleanup; Apps/Browse mock gating, regular entry ad-free, demo list add/edit, no unintended network requests. Local HLS.js 1.7.5: actual MP4-to-HLS M3U URL rotation, downloaded/decoded original local HLS segments, same favorite and stable channel ID, 404 error surfaced within a bounded wait; simulated raw-GitHub HTTP refresh reports changed/removed URLs and preserves previous catalog on failure, no provider AV requests. Hidden/custom groups and ordering exercised. Channel 00 ad-free mock mid-break skip/replay/exit tests passed.
- Unit contract tests: 81 baseline IDs, stable identity, duplicate/malformed URL handling, URL change/removal/repeat, metadata-only public fetch, EPG safe default.
- Existing unchanged TV preview regression passed 1920×1080/1280×720 D-pad, favorites, groups, guide, ambient, personal-channel loop and fallback. Physical Google TV/iPhone and live rights-cleared streams remain unverified. Hosted GitHub CI on exact PR will run independently.
