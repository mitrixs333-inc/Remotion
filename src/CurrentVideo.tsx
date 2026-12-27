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
import { SANS_FONT, URDU_FONT } from "./fonts";
import { UrduCaptions } from "./components/UrduCaptions";
import { ZehnixWatermark } from "./components/ZehnixWatermark";
import type { VideoMeta, VideoProps } from "./types";

export const VIDEO_META: VideoMeta = {
  durationInSeconds: 10.5,
  fps: 30,
  defaultTitle: "Zehnix Studio",
  defaultSubtitle: "Hybrid Remotion + Whisper Colab Pipeline",
};

const hasArabic = (txt: string): boolean => /[\u0600-\u06FF]/.test(txt);

export const CurrentVideo: React.FC<VideoProps> = ({
  title = VIDEO_META.defaultTitle ?? "Zehnix Studio",
  subtitle = VIDEO_META.defaultSubtitle ?? "",
  accentColor = "#00F0FF",
  mediaFile = "",
  mediaType = "none",
  captionsFile = "captions.json",
  showCaptions = true,
  maxWordsPerPage = 5,
  showWatermark = true,
  watermarkText = "ZEHNIX",
  watermarkOpacity = 0.08,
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
    config: { damping: 16, stiffness: 120 },
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - Math.round(fps * 0.6)), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const titleIsUrdu = hasArabic(title);
  const subIsUrdu = hasArabic(subtitle);
  const bgPulse = 0.85 + 0.15 * Math.sin((frame / fps) * 1.4);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060911",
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
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `radial-gradient(circle at 25% 20%, ${accentColor}26, transparent 48%), radial-gradient(circle at 80% 78%, #8B5CF626, transparent 52%), linear-gradient(155deg, #05080F 0%, #0C1322 55%, #070B14 100%)`,
              opacity: bgPulse,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
              backgroundSize: isVertical ? "64px 64px" : "72px 72px",
            }}
          />
        </>
      )}

      {mediaType === "audio" && mediaFile ? (
        <Audio src={staticFile(mediaFile)} />
      ) : null}

      {hasVideoBg ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.58) 100%)",
          }}
        />
      ) : null}

      {showWatermark ? (
        <ZehnixWatermark
          text={watermarkText}
          accentColor={accentColor}
          opacity={hasVideoBg ? 0.06 : watermarkOpacity}
          showBadge={true}
        />
      ) : null}

      {!hasVideoBg && title ? (
        <div
          style={{
            position: "absolute",
            top: isVertical ? "22%" : "20%",
            left: isVertical ? 60 : 120,
            right: isVertical ? 60 : 120,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            transform: `translateY(${interpolate(titleEnter, [0, 1], [28, 0])}px)`,
            opacity: interpolate(titleEnter, [0, 1], [0, 1]),
          }}
        >
          <div
            style={{
              width: 96,
              height: 4,
              borderRadius: 999,
              background: accentColor,
              boxShadow: `0 0 22px ${accentColor}`,
              marginBottom: 28,
            }}
          />
          <div
            dir={titleIsUrdu ? "rtl" : "ltr"}
            style={{
              fontFamily: titleIsUrdu ? URDU_FONT : SANS_FONT,
              fontSize: isVertical ? 76 : 74,
              fontWeight: titleIsUrdu ? 400 : 700,
              lineHeight: titleIsUrdu ? 2.0 : 1.12,
              color: "#F8FAFC",
              letterSpacing: titleIsUrdu ? 0 : -1.5,
              textShadow: "0 12px 40px rgba(0,0,0,0.65)",
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              dir={subIsUrdu ? "rtl" : "ltr"}
              style={{
                marginTop: titleIsUrdu ? 12 : 20,
                fontFamily: subIsUrdu ? URDU_FONT : SANS_FONT,
                fontSize: isVertical ? 34 : 30,
                fontWeight: subIsUrdu ? 400 : 500,
                lineHeight: subIsUrdu ? 2.0 : 1.35,
                color: "rgba(226, 232, 240, 0.78)",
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
          accentColor={accentColor}
          maxWordsPerPage={maxWordsPerPage}
          hasVideoBackground={hasVideoBg}
        />
      ) : null}
    </AbsoluteFill>
  );
};
