# HTML5 Videochat Free

GPL-3.0-or-later VideoWhisper client, extracted from the separately retained proprietary mixed app at legacy-mixed-2026.11.17. The owner authorized this Free edition; the mixed app and private Pro implementation are not relicensed or included here. Copyright VideoWhisper.com; dependencies and vendored assets retain their own notices.

Requires Node 22.12+ to build. Run npm ci, npm run build, npm test and npm audit. build/static contains the classic PHP/WordPress runtime; asset-manifest.json records all hashes. Keep LICENSE notices next to the main script. Development binds loopback and requires the host's window.VideoWhisper bootstrap. No credentials, environment files or source maps belong in a release.

Free publishes one outgoing profile: target640×360,15fps, maximum750kbps video/32kbps audio. Devices/network may provide less. An unsupported constraint retries with ideal dimensions; higher hardware capture is scaled by the RTP sender. Voice requests no camera; text requests no devices. Received Pro media is not capped by the receiver. Device selection, mute/retry/end, broadcasts, playback, video/voice/text chat and existing legacy private request/billing interactions remain. The PHP host owns authentication, room access, prices, wallets and billing; this app is not a Node-managed paid-session engine.

Advanced streaming selectors, presentation/collaboration interfaces and recorder factories are absent from this source/build. The old installed mixed app remains available as a rollback; do not silently replace premium interfaces with a different Free room. Existing basic legacy chat uploads remain part of Free; new managed/private attachment services are separate work.

No remote license check or runtime unlock exists in this edition. Signaling credentials are renewed through the authenticated host; the streaming account/service controls its own access and capacity. GPL users may modify this client: the profile is a product default, not a server-side enforcement or DRM claim.

For WordPress use a compatible host/provider contract1. Hosts must preserve session proofs and reject unauthorized/unsupported paid engines. No companion is required for Free. Private Pro apps are supplied by a separately installed companion. Follow the host's terms/privacy/service disclosures.

## Dependency security maintenance — 2026-12-20

The Node transport dependency `ws` is pinned to 8.23.4 through the Engine.IO client override, addressing CVE-2026-140009 (fixed in 8.23.0). The lock also updates semver to 6.3.2 and 7.8.6 for GHSA-rfgr-cjwv-66j6. The existing browser client remains on Engine.IO 6.6.8 and the emitted JavaScript, CSS and media hashes are identical; the regenerated dependency notice and manifest reflect the lock. Clean install, build, existing tests, local polling/WebSocket upgrade/direct transport echo, and full npm audit passed with zero findings. Keep the override until upgrading Engine.IO client to a compatible release with a fixed ws range, and rerun the dependency and asset checks before removing it.

## Axios security maintenance — 26 December 2026

The browser build uses Axios 1.22.0 for [CVE-2026-144616](https://github.com/advisories/GHSA-26pv-57r2-4g6r). Keep endpoint selection under host control. Avoid combining a slash-only base URL with untrusted request paths. Verify the lock, runtime hashes and updated license notices together when rebuilding.
