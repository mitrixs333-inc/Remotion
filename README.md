# Zehnix Remotion Studio v2 (GitHub + Google Colab)

Official hybrid Remotion template synced with **Zehnix Core Brand Kit v2** (`01_zehnix_core_improved`).

## What's Fixed in v2
- Real Zehnix Z-shard SVG geometry (`src/brand.ts` + `public/brand/*.svg`), replacing the generic cyan hexagon.
- Official brand palette: Obsidian `#0A090F`, Platinum `#EDE7F6`, Royal Violet `#7C3AED`, Lavender `#C4B5FD`.
- Removed `backdropFilter: blur(...)` from captions/watermark (~4x faster headless Chromium renders on Colab CPU).
- Added official animated `ZehnixLogoIdent`, `StealthBrandChrome` (`VioletShardBullet`), and standalone `BrandIdent` (5s) composition.
- Added `unicodeBidi: "isolate"` + `dir="ltr"` wrapping for English/number tokens inside Urdu RTL captions.
- Added `JetBrains Mono` font for section stamps and subtitles.

## Structure
- `src/index.ts` — Remotion root entry point
- `src/Root.tsx` — `Landscape` (16:9), `Vertical` (9:16), and `BrandIdent` (5s) compositions
- `src/brand.ts` — Official Zehnix color tokens and exact SVG vector paths
- `src/fonts.ts` — `Noto Nastaliq Urdu`, `Inter`, and `JetBrains Mono`
- `src/types.ts` — Shared `VideoProps` & `VideoMeta` types
- `src/CurrentVideo.tsx` — Active video slot (replace this file per video via Colab patch)
- `src/BrandIdent.tsx` — Standalone 5.0s Zehnix vector logo ident
- `src/components/ZehnixLogoIdent.tsx` — Animated pure vector Z logo
- `src/components/ZehnixWatermark.tsx` — Fast vector corner badge + watermark + progress bar
- `src/components/StealthBrandChrome.tsx` — Drifting micro-watermark + relocating section stamp
- `src/components/UrduCaptions.tsx` — Fast, solid-dark Urdu RTL/LTR word-highlighted captions
- `public/brand/` — Official Zehnix SVGs (icons, wordmarks, watermarks, lockups)
- `public/captions.json` — Default Whisper/Remotion `Caption[]` JSON

## Hybrid Workflow (Zero Heavy Compute in Gemini Tasks)
1. Push the contents of this folder once to your GitHub repo (`mitrixs333-inc/Remotion`).
2. Generate only the lightweight motion code (`CurrentVideo.tsx` or small `src/` + `public/` patch `.zip`) in chat.
3. Run `zehnix_colab_form_v3.py` in Google Colab to install, patch, chunk-render, and download/save to Drive.
