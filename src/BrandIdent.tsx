import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ZehnixLogoIdent } from "./components/ZehnixLogoIdent";
import { ZEHNIX_COLORS } from "./brand";
import { MONO_FONT } from "./fonts";
import type { VideoProps } from "./types";

// Standalone 5.0-second Zehnix Brand Intro Ident (use mediaFile to attach zehnix_ident_master.wav)
export const BrandIdent: React.FC<VideoProps> = ({
  accentColor = ZEHNIX_COLORS.violetPrimary,
  subtitle = "LEARN • BUILD • UNDERSTAND",
  mediaFile = "",
  mediaType = "none",
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;

  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - Math.round(fps * 0.6)), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const wordmarkIn = interpolate(
    frame,
    [Math.round(fps * 1.25), Math.round(fps * 2.2)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const lineW = interpolate(
    frame,
    [Math.round(fps * 1.15), Math.round(fps * 2.4)],
    [0, isVertical ? 240 : 280],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ZEHNIX_COLORS.obsidian,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 46% 48% at 50% 45%, rgba(109, 40, 217, 0.14) 0%, rgba(10, 9, 15, 0) 70%)",
        }}
      />

      <ZehnixLogoIdent
        size={isVertical ? 340 : 360}
        idPrefix="ident"
        accentColor={accentColor}
      />

      <div
        style={{
          width: lineW,
          height: 1,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(196,181,253,0.45) 50%, transparent 100%)",
          marginTop: -22,
        }}
      />

      <div
        style={{
          marginTop: 24,
          opacity: wordmarkIn,
          transform: `translateY(${(1 - wordmarkIn) * 14}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Img
          src={staticFile("brand/zehnix_wordmark_dark.svg")}
          style={{ height: isVertical ? 38 : 42, width: "auto", objectFit: "contain" }}
        />
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: isVertical ? 14 : 13,
            letterSpacing: 4,
            color: "rgba(237, 231, 246, 0.52)",
            direction: "ltr",
          }}
        >
          {subtitle || "LEARN • BUILD • UNDERSTAND"}
        </span>
      </div>

      {mediaType === "audio" && mediaFile ? (
        <Audio src={staticFile(mediaFile)} volume={0.92} />
      ) : null}
    </AbsoluteFill>
  );
};
