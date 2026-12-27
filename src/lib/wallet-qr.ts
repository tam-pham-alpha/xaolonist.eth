import QRCode from 'qrcode';
import { payloadBytes } from './wallet-pass.ts';

/** Render the exact UTF-8 bytes to an opaque black/white bitmap with a 4-module quiet zone. */
export function makeQrPixels(message: string) {
  const bytes = payloadBytes(message);
  const qr = QRCode.create([{ data: new Uint8ClampedArray(bytes), mode: 'byte' }], { errorCorrectionLevel: 'M' });
  const quiet = 4;
  const scale = Math.max(4, Math.floor(840 / (qr.modules.size + quiet * 2)));
  const width = (qr.modules.size + quiet * 2) * scale;
  const pixels = new Uint8ClampedArray(width * width * 4).fill(255);
  for (let y = 0; y < qr.modules.size; y++) {
    for (let x = 0; x < qr.modules.size; x++) {
      if (!qr.modules.get(y, x)) continue;
      for (let dy = 0; dy < scale; dy++) {
        let offset = ((y + quiet) * scale + dy) * width * 4 + (x + quiet) * scale * 4;
        for (let dx = 0; dx < scale; dx++, offset += 4) {
          pixels[offset] = pixels[offset + 1] = pixels[offset + 2] = 0;
        }
      }
    }
  }
  return { pixels, width };
}
