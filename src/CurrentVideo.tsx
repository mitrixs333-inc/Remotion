import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Caption } from "@remotion/captions";
import { ZEHNIX_COLORS } from "./brand";
import { MONO_FONT, SANS_FONT, URDU_FONT } from "./fonts";
import { UrduCaptions } from "./components/UrduCaptions";
import { ZehnixWatermark } from "./components/ZehnixWatermark";
import { ZehnixLogoIdent } from "./components/ZehnixLogoIdent";
import type { VideoMeta, VideoProps } from "./types";

export const VIDEO_META: VideoMeta = {
  durationInSeconds: 10.5,
  fps: 30,
  defaultTitle: "Zehnix Studio",
  defaultSubtitle: "Official Remotion + Colab Pipeline",
  sectionTag: "ZEHNIX // STUDIO",
};

const hasArabic = (txt: string): boolean => /[\u0600-\u06FF]/.test(txt);

export const CurrentVideo: React.FC<VideoProps> = ({
  title = VIDEO_META.defaultTitle ?? "Zehnix Studio",
  subtitle = VIDEO_META.defaultSubtitle ?? "",
  accentColor = ZEHNIX_COLORS.violetPrimary,
  mediaFile = "",
  mediaType = "none",
  captionsFile = "captions.json",
  showCaptions = true,
  maxWordsPerPage = 5,
  showWatermark = true,
  watermarkText = "ZEHNIX",
  watermarkOpacity = 0.045,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const isVertical = height > width;
  const hasVideoBg = mediaType === "video" && Boolean(mediaFile);

  const [captions, setCaptions] = useState<Caption[]>([]);
  const [handle] = useState(() =>
    showCaptions && captionsFile ? delayRender("Loading captions JSON") : null
  );

  useEffect(() => {
    if (handle === null) return;
    let active = true;

    fetch(staticFile(captionsFile))
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!active) return;
        setCaptions(Array.isArray(data) ? data : []);
        continueRender(handle);
      })
      .catch(() => {
        if (!active) return;
        setCaptions([]);
        try {
          continueRender(handle);
        } catch (err) {
          cancelRender(err);
        }
      });

    return () => {
      active = false;
    };
  }, [captionsFile, handle]);

  const titleEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - Math.round(fps * 0.6)), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const titleIsUrdu = hasArabic(title);
  const subIsUrdu = hasArabic(subtitle);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ZEHNIX_COLORS.obsidian,
        overflow: "hidden",
        opacity: fadeOut,
      }}
    >
      {mediaType === "video" && mediaFile ? (
        <OffthreadVideo
          src={staticFile(mediaFile)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 52% 48% at 50% 38%, ${accentColor}20 0%, ${ZEHNIX_COLORS.obsidian} 72%)`,
          }}
        />
      )}

      {mediaType === "audio" && mediaFile ? <Audio src={staticFile(mediaFile)} /> : null}

      {hasVideoBg ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(10,9,15,0.34) 0%, rgba(10,9,15,0.06) 38%, rgba(10,9,15,0.68) 100%)",
          }}
        />
      ) : null}

      {showWatermark ? (
        <ZehnixWatermark
          text={watermarkText}
          accentColor={accentColor}
          opacity={hasVideoBg ? 0.035 : watermarkOpacity}
          showBadge={true}
          showProgressBar={true}
        />
      ) : null}

      {!hasVideoBg && title ? (
        <div
          style={{
            position: "absolute",
            top: isVertical ? "18%" : "14%",
            left: isVertical ? 60 : 120,
            right: isVertical ? 60 : 120,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            transform: `translateY(${interpolate(titleEnter, [0, 1], [24, 0])}px)`,
            opacity: interpolate(titleEnter, [0, 1], [0, 1]),
          }}
        >
          <div style={{ marginBottom: 14 }}>
            <ZehnixLogoIdent
              size={isVertical ? 140 : 132}
              idPrefix="hero"
              accentColor={accentColor}
            />
          </div>
          <div
            style={{
              width: 72,
              height: 2,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${ZEHNIX_COLORS.violetDeep}, ${ZEHNIX_COLORS.lavender})`,
              marginBottom: 22,
            }}
          />
          <div
            dir={titleIsUrdu ? "rtl" : "ltr"}
            style={{
              fontFamily: titleIsUrdu ? URDU_FONT : SANS_FONT,
              fontSize: isVertical ? 72 : 68,
              fontWeight: titleIsUrdu ? 400 : 700,
              lineHeight: titleIsUrdu ? 2.0 : 1.12,
              color: ZEHNIX_COLORS.platinumLight,
              letterSpacing: titleIsUrdu ? 0 : -1.5,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              dir={subIsUrdu ? "rtl" : "ltr"}
              style={{
                marginTop: titleIsUrdu ? 10 : 18,
                fontFamily: subIsUrdu ? URDU_FONT : MONO_FONT,
                fontSize: isVertical ? 30 : 22,
                fontWeight: 400,
                lineHeight: subIsUrdu ? 2.0 : 1.4,
                letterSpacing: subIsUrdu ? 0 : 1.5,
                color: ZEHNIX_COLORS.textMuted,
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>
      ) : null}

      {showCaptions && captions.length > 0 ? (
        <UrduCaptions
          captions={captions}
          accentColor={ZEHNIX_COLORS.lavender}
          maxWordsPerPage={maxWordsPerPage}
          hasVideoBackground={hasVideoBg}
        />
      ) : null}
    </AbsoluteFill>
  );
};
