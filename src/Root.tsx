import React from "react";
import { Composition } from "remotion";
import { CurrentVideo, VIDEO_META } from "./CurrentVideo";
import { BrandIdent } from "./BrandIdent";
import { ZEHNIX_COLORS } from "./brand";
import type { VideoProps } from "./types";

const defaultProps: VideoProps = {
  title: VIDEO_META.defaultTitle ?? "Zehnix Studio",
  subtitle: VIDEO_META.defaultSubtitle ?? "",
  accentColor: ZEHNIX_COLORS.violetPrimary,
  mediaFile: "",
  mediaType: "none",
  captionsFile: "captions.json",
  showCaptions: true,
  maxWordsPerPage: 5,
  showWatermark: true,
  watermarkText: "ZEHNIX",
  watermarkOpacity: 0.045,
};

const makeCalcMetadata =
  (fallbackWidth: number, fallbackHeight: number, fallbackDurationSec = 10) =>
  ({ props }: { props: VideoProps }) => {
    const fps = props.fps && props.fps > 0 ? props.fps : VIDEO_META.fps || 30;
    const durationSec =
      props.durationInSeconds && props.durationInSeconds > 0
        ? props.durationInSeconds
        : fallbackDurationSec;

    return {
      fps,
      width: props.width && props.width > 0 ? props.width : fallbackWidth,
      height: props.height && props.height > 0 ? props.height : fallbackHeight,
      durationInFrames: Math.max(1, Math.round(durationSec * fps)),
    };
  };

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Landscape"
        component={CurrentVideo}
        durationInFrames={Math.round((VIDEO_META.durationInSeconds || 10) * (VIDEO_META.fps || 30))}
        fps={VIDEO_META.fps || 30}
        width={1920}
        height={1080}
        defaultProps={defaultProps}
        calculateMetadata={makeCalcMetadata(1920, 1080, VIDEO_META.durationInSeconds || 10)}
      />
      <Composition
        id="Vertical"
        component={CurrentVideo}
        durationInFrames={Math.round((VIDEO_META.durationInSeconds || 10) * (VIDEO_META.fps || 30))}
        fps={VIDEO_META.fps || 30}
        width={1080}
        height={1920}
        defaultProps={defaultProps}
        calculateMetadata={makeCalcMetadata(1080, 1920, VIDEO_META.durationInSeconds || 10)}
      />
      <Composition
        id="BrandIdent"
        component={BrandIdent}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          ...defaultProps,
          subtitle: "LEARN • BUILD • UNDERSTAND",
        }}
        calculateMetadata={makeCalcMetadata(1920, 1080, 5)}
      />
    </>
  );
};
