import { loadFont as loadUrdu } from "@remotion/google-fonts/NotoNastaliqUrdu";
import { loadFont as loadSans } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const urduFont = loadUrdu("normal", {
  weights: ["400", "700"],
  ignoreTooManyRequestsWarning: true,
});

const sansFont = loadSans("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

const monoFont = loadMono("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

export const URDU_FONT = `"${urduFont.fontFamily}", "Noto Nastaliq Urdu", "Noto Naskh Arabic", serif`;
export const SANS_FONT = `"${sansFont.fontFamily}", Inter, "Liberation Sans", system-ui, sans-serif`;
export const MONO_FONT = `"${monoFont.fontFamily}", "JetBrains Mono", "DejaVu Sans Mono", monospace`;
