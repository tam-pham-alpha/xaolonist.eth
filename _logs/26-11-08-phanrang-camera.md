# Phan Rang camera deployment

User authorized deployment on 2026-11-08: camera -> NUC -> Tailscale -> PAVN -> phanrangkitecenter.anh4gs.xyz, public player embeddable in WordPress. No git commit or push is required.

- NUC 100.103.18.57: go2rtc 1.9.15, FFmpeg H.265 to H.264 1280-wide, AAC passthrough, encoding on demand. Nginx sidecar exposes only the fixed camera WebSocket and player assets on loopback/Tailscale port 11984.
- Camera main: HEVC 2304x1296 15fps; substream: HEVC 768x432 10fps.
- PAVN 103.7.43.119 / Tailscale 100.66.181.20: existing Nginx terminates public TLS and proxies to NUC. No video encoding on PAVN.
- Cloudflare A record created with proxied=false, TTL 300. Video does not traverse Cloudflare proxy.
- Camera credentials exist only in ignored runtime/go2rtc.yaml on NUC. Cloudflare token is used in memory only.
- No RTSP/API/admin ports published. Public playback uses MSE/MP4 over WebSocket; no WebRTC UDP ports needed.
- Rollback: remove only camera Nginx site on PAVN and reload after nginx -t; docker compose down in camera module on NUC; remove camera DNS record if desired.

Validation and final deployment status will be appended after checks.

## Deployed and verified

- Public DNS created using account-scoped token without persisting it. A record is DNS only.
- NUC Docker Compose started successfully; camera credentials mode 600, runtime ignored. RTSP is loopback-only inside the container for FFmpeg.
- PAVN HTTP and HTTPS sites installed and Nginx configuration validated. Let’s Encrypt certificate expires 2027-02-06; certbot timer and Nginx reload hook enabled. TLS chain verified.
- Fixed gateway WebSocket Host/Origin forwarding and query handling; client query parameters are replaced by src=camera.
- Public WSS negotiated avc1.640029 + mp4a.40.2 and received 1,699,488 bytes in 10.1 seconds, including with src=invalid.
- Chrome decoded 1280x720 and playback time advanced from 12.92 to 25.26 seconds, readyState 4.
- During playback: go2rtc CPU 43.39% of one core, memory 102 MiB; gateway CPU 0.19%, memory 12 MiB.
- No git commit or push performed. Browser compatibility beyond Chrome/macOS and sustained/concurrent load remain untested.
