import { VideoRTC } from './video-rtc.js';

customElements.define('video-rtc', VideoRTC);
const player = document.createElement('video-rtc');
player.mode = 'mse,mp4';
player.media = 'video,audio';
player.background = false;
player.src = new URL('/api/ws?src=camera', location.href);
document.body.append(player);

const status = document.querySelector('#status');
const video = player.querySelector('video');
if (video) {
  video.controls = true;
  video.muted = true;
  video.playsInline = true;
  video.addEventListener('playing', () => { status.hidden = true; });
  video.addEventListener('waiting', () => {
    status.textContent = 'Đang tải video…';
    status.hidden = false;
  });
  video.addEventListener('error', () => {
    status.textContent = 'Mất kết nối camera. Đang thử kết nối lại…';
    status.hidden = false;
  });
}
