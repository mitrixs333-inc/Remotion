import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { ZEHNIX_COLORS, ZEHNIX_SVG_PATHS } from "../brand";
import { MONO_FONT } from "../fonts";

type Props = {
  text?: string;
  accentColor?: string;
  opacity?: number;
  showBadge?: boolean;
  showProgressBar?: boolean;
};

// Pure vector watermark using official Zehnix geometry — NO backdropFilter blur (4x faster headless renders)
export const ZehnixWatermark: React.FC<Props> = ({
  text = "ZEHNIX",
  accentColor = ZEHNIX_COLORS.violetPrimary,
  opacity = 0.045,
  showBadge = true,
  showProgressBar = true,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const isVertical = height > width;
  const emblemSize = isVertical ? Math.round(width * 0.54) : Math.round(height * 0.44);
  const badgePad = isVertical ? 40 : 34;
  const progress = durationInFrames > 1 ? Math.min(1, Math.max(0, frame / (durationInFrames - 1))) : 0;

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          opacity,
        }}
      >
        <svg
          width={emblemSize}
          height={emblemSize}
          viewBox="80 140 840 720"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d={ZEHNIX_SVG_PATHS.mainFrame} fillRule="evenodd" fill="#FFFFFF" />
          <path d={ZEHNIX_SVG_PATHS.bottomBar} fill="#FFFFFF" />
          <path d={ZEHNIX_SVG_PATHS.violetShard} fill={accentColor} />
        </svg>
      </div>

      {showBadge ? (
        <div
          style={{
            position: "absolute",
            top: badgePad,
            right: badgePad,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: isVertical ? "9px 16px" : "7px 14px",
            borderRadius: 999,
            backgroundColor: "rgba(14, 13, 21, 0.88)",
            border: `1px solid ${ZEHNIX_COLORS.borderSubtle}`,
            pointerEvents: "none",
          }}
        >
          <svg
            width={18}
            height={18}
            viewBox="80 140 840 720"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d={ZEHNIX_SVG_PATHS.mainFrame} fillRule="evenodd" fill={ZEHNIX_COLORS.platinum} />
            <path d={ZEHNIX_SVG_PATHS.bottomBar} fill={ZEHNIX_COLORS.platinum} />
            <path d={ZEHNIX_SVG_PATHS.violetShard} fill={accentColor} />
            <path d={ZEHNIX_SVG_PATHS.apertureSlash} fill={ZEHNIX_COLORS.lavender} />
          </svg>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: isVertical ? 18 : 14,
              fontWeight: 600,
              letterSpacing: 3,
              color: "rgba(237, 231, 246, 0.85)",
              direction: "ltr",
            }}
          >
            {text}
          </span>
        </div>
      ) : null}

      {showProgressBar ? (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 3,
            backgroundColor: "rgba(255,255,255,0.06)",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress * 100}%`,
              background: `linear-gradient(90deg, ${ZEHNIX_COLORS.violetDeep} 0%, ${accentColor} 75%, ${ZEHNIX_COLORS.lavender} 100%)`,
            }}
          />
        </div>
      ) : null}
    </>
  );
};
