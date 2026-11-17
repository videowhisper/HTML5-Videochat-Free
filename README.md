# HTML5 Videochat Free

GPL-3.0-or-later VideoWhisper client, extracted from the separately retained proprietary mixed app at legacy-mixed-2026.11.17. The owner authorized this Free edition; the mixed app and private Pro implementation are not relicensed or included here. Copyright VideoWhisper.com; dependencies and vendored assets retain their own notices.

Requires Node 22.12+ to build. Run npm ci, npm run build, npm test and npm audit. build/static contains the classic PHP/WordPress runtime; asset-manifest.json records all hashes. Keep LICENSE notices next to the main script. Development binds loopback and requires the host's window.VideoWhisper bootstrap. No credentials, environment files or source maps belong in a release.

Free publishes one outgoing profile: target640×360,15fps, maximum750kbps video/32kbps audio. Devices/network may provide less. An unsupported constraint retries with ideal dimensions; higher hardware capture is scaled by the RTP sender. Voice requests no camera; text requests no devices. Received Pro media is not capped by the receiver. Device selection, mute/retry/end, broadcasts, playback, video/voice/text chat and existing legacy private request/billing interactions remain. The PHP host owns authentication, room access, prices, wallets and billing; this app is not a Node-managed paid-session engine.

Advanced streaming selectors, presentation/collaboration interfaces and recorder factories are absent from this source/build. The old installed mixed app remains available as a rollback; do not silently replace premium interfaces with a different Free room. Existing basic legacy chat uploads remain part of Free; new managed/private attachment services are separate work.

No remote license check or runtime unlock exists in this edition. Signaling credentials are renewed through the authenticated host; the streaming account/service controls its own access and capacity. GPL users may modify this client: the profile is a product default, not a server-side enforcement or DRM claim.

For WordPress use a compatible host/provider contract1. Hosts must preserve session proofs and reject unauthorized/unsupported paid engines. No companion is required for Free. Private Pro apps are supplied by a separately installed companion. Follow the host's terms/privacy/service disclosures.
