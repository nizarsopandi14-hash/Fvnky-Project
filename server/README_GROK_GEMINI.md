# Grok + Gemini (Coding & Image) Integration Notes

## Env vars
- `GROK_API_KEY` (text)
- `GROK_MODEL` (optional, default: `grok-2-latest`)
- `GEMINI_CODING_API_KEY` (coding/text)
- `GEMINI_CODING_MODEL` (optional)
- `GEMINI_IMAGE_API_KEY` (image)
- `GEMINI_IMAGE_MODEL` (optional)

## Routing di server
- `provider=auto`:
  - jika `GROK_API_KEY` ada => `grok`
  - kalau tidak ada => `gemini_coding` jika `GEMINI_CODING_API_KEY` ada
  - kalau tidak ada juga => fallback `grok`

## Image
File adapter `server/lib/providers/gemini-image.js` adalah placeholder.
Perlu disesuaikan REST endpoint Imagen sesuai docs provider yang kamu pakai.

