# Zehnix Remotion Studio (Hybrid Base)

Reusable base template for Urdu / English Remotion videos rendered in Google Colab.

## Structure
- src/index.ts — Entry point
- src/Root.tsx — Registers Landscape (16:9) and Vertical (9:16) compositions with dynamic metadata
- src/fonts.ts — Loads Noto Nastaliq Urdu and Inter via @remotion/google-fonts
- src/types.ts — Shared VideoProps and VideoMeta types
- src/components/UrduCaptions.tsx — RTL dark-glass word-by-word animated captions (Remotion JSON)
- src/components/ZehnixWatermark.tsx — Subtle geometric brand emblem & watermark
- src/CurrentVideo.tsx — Default showcase / active video slot (replace this file per video)
- public/captions.json — Active Remotion Caption[] JSON (Whisper output)

## Hybrid Workflow
1. Push this folder once to a public GitHub repo (do NOT upload heavy videos/audio).
2. For each new video, swap only `src/CurrentVideo.tsx` (or upload a tiny patch zip in Colab).
3. Pass audio/video and `captions.json` straight into the Remotion Colab Form.
