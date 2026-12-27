import type { Caption } from "@remotion/captions";

export type CaptionItem = Caption;

export type VideoMeta = {
  durationInSeconds: number;
  fps: number;
  defaultTitle?: string;
  defaultSubtitle?: string;
  sectionTag?: string;
};

export type VideoProps = {
  title?: string;
  subtitle?: string;
  accentColor?: string;
  mediaFile?: string;
  mediaType?: "none" | "audio" | "video";
  captionsFile?: string;
  showCaptions?: boolean;
  maxWordsPerPage?: number;
  showWatermark?: boolean;
  watermarkText?: string;
  watermarkOpacity?: number;
  sectionTag?: string;
  durationInSeconds?: number;
  fps?: number;
  width?: number;
  height?: number;
};
