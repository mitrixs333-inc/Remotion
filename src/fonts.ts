import { loadFont as loadUrdu } from "@remotion/google-fonts/NotoNastaliqUrdu";
import { loadFont as loadSans } from "@remotion/google-fonts/Inter";

const urduFont = loadUrdu("normal", {
  weights: ["400", "700"],
  ignoreTooManyRequestsWarning: true,
});

const sansFont = loadSans("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

export const URDU_FONT = `"${urduFont.fontFamily}", "Noto Nastaliq Urdu", serif`;
export const SANS_FONT = `"${sansFont.fontFamily}", Inter, system-ui, sans-serif`;
