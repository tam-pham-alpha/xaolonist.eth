/** Local-only Wallet pass design model. Templates are Xaolonist artwork, not issuer cards. */
export type Pattern = 'rays' | 'waves' | 'dots' | 'orbit' | 'grid' | 'confetti';
export type PassTemplate = {
  id: string;
  vn: string;
  en: string;
  icon: string;
  base: string;
  accent: string;
  pattern: Pattern;
};
export const PASS_TEMPLATES: readonly PassTemplate[] = [
  { id:'sunburst', vn:'Nắng mật ong', en:'Honey Sun', icon:'☀️', base:'#9e3500', accent:'#ffbe47', pattern:'rays' },
  { id:'coral', vn:'San hô', en:'Coral Pop', icon:'🪸', base:'#a32853', accent:'#ff956d', pattern:'rays' },
  { id:'lime', vn:'Chanh xanh', en:'Lime Fizz', icon:'🍋', base:'#245c37', accent:'#b9ed58', pattern:'rays' },
  { id:'violet', vn:'Tím hoàng hôn', en:'Violet Dusk', icon:'🌙', base:'#362478', accent:'#c385ff', pattern:'rays' },
  { id:'lagoon', vn:'Biển xanh', en:'Blue Lagoon', icon:'🌊', base:'#003f63', accent:'#47a8ff', pattern:'waves' },
  { id:'mint', vn:'Bạc hà', en:'Mint Breeze', icon:'🌿', base:'#12584e', accent:'#75edd0', pattern:'waves' },
  { id:'peach', vn:'Đào mềm', en:'Peach Sorbet', icon:'🍑', base:'#8a3d6c', accent:'#ffb98b', pattern:'waves' },
  { id:'aurora', vn:'Cực quang', en:'Aurora', icon:'🌌', base:'#142a65', accent:'#64e9c0', pattern:'waves' },
  { id:'berry', vn:'Dâu rừng', en:'Berry Jam', icon:'🍓', base:'#7b1645', accent:'#f879b9', pattern:'dots' },
  { id:'coffee', vn:'Cà phê sữa', en:'Latte', icon:'☕', base:'#65412c', accent:'#d5a777', pattern:'dots' },
  { id:'matcha', vn:'Matcha', en:'Matcha', icon:'🍵', base:'#38542c', accent:'#a9cc76', pattern:'dots' },
  { id:'bubblegum', vn:'Kẹo bông', en:'Bubblegum', icon:'🍬', base:'#6b3f9b', accent:'#ff90c8', pattern:'dots' },
  { id:'cosmos', vn:'Vũ trụ', en:'Cosmos', icon:'🪐', base:'#151c4b', accent:'#7768f5', pattern:'orbit' },
  { id:'rose', vn:'Hoa hồng', en:'Rose Orbit', icon:'🌹', base:'#6f1b52', accent:'#ef64a0', pattern:'orbit' },
  { id:'sapphire', vn:'Lam ngọc', en:'Sapphire', icon:'💎', base:'#123775', accent:'#63d3ff', pattern:'orbit' },
  { id:'ember', vn:'Than hồng', en:'Ember', icon:'🔥', base:'#612016', accent:'#ff8844', pattern:'orbit' },
  { id:'midnight', vn:'Đêm thành phố', en:'Midnight Grid', icon:'🌃', base:'#151922', accent:'#6088ad', pattern:'grid' },
  { id:'jade', vn:'Ngọc bích', en:'Jade Grid', icon:'🟢', base:'#174d3a', accent:'#6fdd9b', pattern:'grid' },
  { id:'lavender', vn:'Oải hương', en:'Lavender', icon:'🪻', base:'#42315f', accent:'#a9a0f8', pattern:'grid' },
  { id:'gold', vn:'Vàng ánh kim', en:'Gold Rush', icon:'✨', base:'#6b4d15', accent:'#f8d56b', pattern:'grid' },
  { id:'party', vn:'Tiệc pháo giấy', en:'Confetti Party', icon:'🎉', base:'#3f277c', accent:'#f087ed', pattern:'confetti' },
  { id:'island', vn:'Đảo nhiệt đới', en:'Tropical Island', icon:'🏝️', base:'#146069', accent:'#ffc869', pattern:'confetti' },
  { id:'cherry', vn:'Anh đào', en:'Cherry Blossom', icon:'🌸', base:'#81375c', accent:'#ffb5d1', pattern:'confetti' },
  { id:'orange', vn:'Cam mùa hè', en:'Orange Soda', icon:'🍊', base:'#93411c', accent:'#ffc16e', pattern:'confetti' },
] as const;

export const MAX_QR_BYTES = 1200;
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
export const DEMO_PAYLOAD = 'https://anh4gs.xyz';

export function payloadBytes(message: string): Uint8Array {
  const bytes = new TextEncoder().encode(message);
  if (!bytes.length || bytes.length > MAX_QR_BYTES) throw new Error('payload-size');
  // Reject values which cannot be represented exactly as UTF-8 in the editor.
  if (message.includes('\r') || new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes) !== message) {
    throw new Error('payload-encoding');
  }
  return bytes;
}

export function decodePayload(bytes: Uint8Array): string {
  const message = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  const roundtrip = payloadBytes(message);
  if (roundtrip.length !== bytes.length || roundtrip.some((byte, i) => byte !== bytes[i])) {
    throw new Error('payload-encoding');
  }
  return message;
}

export type PassFields = { title: string; label: string; value: string; note: string };
export function makeDraft(template: PassTemplate, fields: PassFields, message: string) {
  payloadBytes(message);
  // Intentionally not a signed pass.json: server owns signer/issuer identifiers.
  return {
    version: 1,
    templateId: template.id,
    appearance: { base: template.base, accent: template.accent, pattern: template.pattern },
    fields,
    barcode: { format: 'PKBarcodeFormatQR', message, messageEncoding: 'utf-8' },
  };
}
