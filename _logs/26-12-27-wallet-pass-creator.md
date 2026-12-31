# Wallet Pass Creator — MVP and next steps

## User flow

Add a bilingual beta tool to /tools/wallet-pass and /en/tools/wallet-pass, using the existing shared tool registry and Astro layout. Import an image of a QR (or paste QR text), decode in the browser, choose one of 24 Xaolonist-designed themes, customize the title, label, value, note and two colors, preview the result, then export the full preview (artwork, text, QR and footer) as a 3x PNG. The initial QR is a harmless demo URL, not a payment code. No QR images, payloads, or personal data are included in this repository.

The design and QR are independent. QR payload bytes are authoritative, not the displayed fields. Decode bytes with jsQR; accept only exact UTF-8 round-trips (no CR or unsupported binary encodings) and at most 1200 bytes; don't trim, rewrite payment TLVs, recompute recipient details, or change checksums. Encode byte mode with four-module white quiet zone, black modules and medium error correction. Validate the downloaded QR with a banking app before transferring money. Dynamic/expiring QR codes are not durable passes.

## Scope

The beta intentionally runs entirely on-device. No accounts, DB, network API, QR analytics, localStorage, pass signing or Apple Developer credentials. A failed import clears the earlier payload. The Apple Wallet control is visibly disabled and explains why. The QR-only and JSON download buttons have been removed. The PNG is not an installable pass. Decorative backgrounds are approximate concept art; Wallet controls layout and QR rendering. No bank branding/issuer claims. The site is not processing transfers.

## Wallet design proposal (not implemented)

Use Apple's [Poster Generic Pass](https://developer.apple.com/documentation/walletpasses/creating-a-poster-generic-pass) museum layout as a reference: background artwork, a logo, one header field, up to four primary fields and two footer fields. Keep the QR native, not baked into the artwork. Up to two Featured Actions can link to relevant destinations. Include `posterGeneric` for iOS/watchOS 27+ and a `generic` fallback in the same pass for older versions. Start with one Citrus design before adapting all 24 themes.

## Public issuance decision (open)

[Apple Developer Program License Agreement, Attachment 5](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/) permits web distribution without an iOS app, but not signing third-party passes with our Pass Type ID. Branding alone does not resolve who issues a pass. Confirm with Apple whether user-customized cards and personal payment QR codes (including VietQR) qualify before enabling public signing. Do not assume approval or a blanket ban.

- Sections 1 and 2: use our own brand, secure rights to third-party marks, and include issuer support name, address, telephone and email on the pass. Do not charge for Wallet access. Review Apple's promotional rights under section 2.4 before accepting user artwork.
- Sections 3 and 4: choose the appropriate template, respect consent and data-sharing limits, and never use pass data for targeted advertising or share it with data brokers. NFC requires separate approval. Apple can review passes and revoke the Pass Type ID.
- When issuance is enabled, use the [official web badge](https://developer.apple.com/wallet/add-to-apple-wallet-guidelines/) only for compatible passes. Explain any transfer of personal data to the signer before submission; the current on-device privacy statement would need updating.

## Devin handoff: signing and actual Add to Wallet

1. Confirm Apple Developer Program membership, dedicated Pass Type ID and signing certificate plus Apple WWDR intermediate certificate. Never place certificate private keys in frontend, Git or chat. Determine whether personal self-authored passes under the Xaolonist brand are permitted under the current Apple agreement before enabling public issuance; no third-party pass signing or protected trademarks without rights. Provide required issuer support info. See Attachment 5 of the [Apple agreement](https://developer.apple.com/support/downloads/terms/apple-developer-program/Apple-Developer-Program-License-Agreement-English.pdf#page=77).
2. Use a separate minimal signer service, not the Claude/brain process or a general-purpose signing endpoint. Validate fixed allowlisted template IDs, bounded text, 6-digit hex colors and exact UTF-8 QR bytes. Generate unique serial number, fixed issuer/description/pass type/team ID; construct pass.json with generic pass fields and barcodes[0] format PKBarcodeFormatQR, message exactly as decoded, messageEncoding utf-8. Use Apple-supported artwork/field layout, default safe scheme for older iOS; test gradients/background asset behavior instead of promising pixel parity. Local SVG/CSS preview is not an Apple-rendered pass.
3. Generate the pass bundle and manifest, sign with the designated certificate using PKCS#7 detached signature plus WWDR, package .pkpass. Keep the credential in an isolated runtime secret store, no user payload logs, temporary files only if required and securely cleaned, no durable storage of QR data. Put the signing route behind rate limits, body caps, abuse protection and an explicit enable flag. Default disabled. Do not offer third-party issuer impersonation or NFC/Apple Pay.
4. Serve the signed file with Content-Type application/vnd.apple.pkpass and no-store over HTTPS. Safari must present the actual Add to Wallet sheet and the user confirms. Do not label JSON/download previews as installable. Provide clear error for missing/expired credentials and no unsigned fallback. No database for static one-time passes.
5. Test iOS Safari on a real device, including Wallet installation, then scan the actual rendered QR against the original byte-for-byte. Include synthetic VietQR-like fixtures (never real account details), Unicode, long/invalid payloads, unreadable image, no/expired certificate, rate limits, and privacy. Signed passes must not silently alter data. Confirm the deployment is approved separately.

References: [Building a pass](https://developer.apple.com/documentation/walletpasses/building-a-pass), [Pass.Barcodes](https://developer.apple.com/documentation/walletpasses/pass/barcodes-data.dictionary), [Wallet identifiers and certificates](https://developer.apple.com/help/account/capabilities/create-wallet-identifiers-and-certificates).

## Historical MVP verification (before the full-card PNG change)

- `node --test scripts/wallet-pass.test.mjs` (Node 24): four tests passed, including exact decoded bytes of regenerated 170-byte synthetic payload, Unicode, 1200-byte limit, template count and draft invariants.
- `yarn typecheck`: zero errors; `yarn build`: 249 pages built.
- Local Chromium smoke of built VN mobile and EN desktop pages: 24 choices, template switch, custom title, synthetic image import, JSON export, malformed-image fail-closed behavior, disabled Wallet control, tools gallery link, no horizontal overflow or page errors. Actual iOS Wallet installation is not tested because signing is intentionally off.
