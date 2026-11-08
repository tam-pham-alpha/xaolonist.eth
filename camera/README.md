# Phan Rang Kite Center camera

Public player: https://phanrangkitecenter.anh4gs.xyz/

Camera RTSP -> go2rtc/FFmpeg on NUC -> read-only Nginx gateway -> Tailscale -> PAVN Nginx HTTPS -> browser. Cloudflare provides DNS only, not media delivery.

## Embed in WordPress

Use a Custom HTML block:

```html
<iframe src="https://phanrangkitecenter.anh4gs.xyz/"
  title="Phan Rang Kite Center live camera"
  style="width:100%;aspect-ratio:16/9;border:0"
  allow="autoplay;fullscreen" allowfullscreen loading="lazy"></iframe>
```

Playback is public and starts muted. The player uses the upstream go2rtc VideoRTC component, MSE/MP4 over WebSocket, with automatic reconnection. Chrome on macOS was verified; other browsers, particularly older iOS/Safari, need separate device testing. No recording is configured.

## NUC

Location: `/home/djao/prod/xaolonist.eth/camera`.

Copy `go2rtc.example.yaml` to `runtime/go2rtc.yaml`, substitute the camera credentials, and set permissions to 600. Never commit that runtime file. The Docker images are pinned by digest.

```sh
docker compose config --quiet
docker compose up -d go2rtc
docker compose run --rm --no-deps gateway nginx -t
docker compose up -d
curl -fsS http://127.0.0.1:11984/healthz
docker compose ps
```

The gateway binds only to NUC loopback and Tailscale `100.103.18.57:11984`. go2rtc has no published ports. Its container-local RTSP listener is needed by FFmpeg named sources. FFmpeg starts on demand; one shared 1280x720 H.264/AAC stream is used for viewers. CPU encoding currently targets 1.6 Mbps with 2 Mbps maximum. Both camera streams were originally HEVC.

Only `/`, `/player.js`, `/video-rtc.js`, `/api/ws`, and `/healthz` are exposed. The WebSocket source is forcibly set to `camera`; request arguments cannot select other streams or external sources. API/configuration pages return 404. Healthz checks the gateway process, not camera freshness.

## PAVN

Nginx sites are `/etc/nginx/sites-available/phanrang-camera-http` and `phanrang-camera-https`, symlinked in `sites-enabled`. Source configurations are in `nginx/`. They proxy to the NUC gateway over Tailscale. Existing sites are untouched.

DNS: A `phanrangkitecenter.anh4gs.xyz` -> `103.7.43.119`, TTL 300, **DNS only**.

Certificate: `/etc/letsencrypt/live/phanrangkitecenter.anh4gs.xyz/`, automatically renewed by `certbot.timer`. ACME webroot: `/var/www/phanrang-camera-acme`. Renewal deploy hook reloads Nginx. A Cloudflare Origin CA certificate is not sufficient for DNS-only public access.

Both NUC and PAVN need to be online and connected to Tailscale. PAVN performs no video encoding but relays every viewer's traffic. Uplink and VPS traffic grow with concurrent viewers. The initial Tailscale path used a Singapore DERP relay, which may add latency.

## Verification

```sh
python3 smoke.py 'wss://phanrangkitecenter.anh4gs.xyz/api/ws?src=camera'
python3 smoke.py 'wss://phanrangkitecenter.anh4gs.xyz/api/ws?src=invalid'
```

Both should negotiate H.264/AAC and receive binary media; the second checks fixed-source routing. Run from a machine with working public DNS and trusted CA certificates.

## Operations and rollback

```sh
# NUC: stop only this module
docker compose down
# Start again
docker compose up -d
# Apply a gateway-only config change
docker compose exec gateway nginx -t
docker compose exec gateway nginx -s reload
```

If go2rtc is recreated with a new Docker IP, restart the gateway so Nginx resolves the new upstream. Avoid dumping go2rtc config, process arguments, or raw debug logs into tickets: they can contain camera credentials.

To remove public exposure, remove only the two camera symlinks from PAVN sites-enabled, run `nginx -t`, reload Nginx, and remove this DNS record. Do not change other sites or the existing Cloudflare tunnels.
