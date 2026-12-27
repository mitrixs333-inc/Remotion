import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ZEHNIX_COLORS } from "../brand";
import { MONO_FONT } from "../fonts";

export const VioletShardBullet: React.FC<{ size?: number; color?: string }> = ({
  size = 14,
  color = ZEHNIX_COLORS.violetBright,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ flexShrink: 0, marginTop: 4 }}
  >
    <path d="M19 3L5 19H12L19 3Z" fill={color} />
  </svg>
);

export const StealthBrandChrome: React.FC<{
  sectionTag: string;
  lockupCorner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  globalProgress: number;
  showPattern?: boolean;
  accentColor?: string;
}> = ({
  sectionTag,
  lockupCorner = "top-left",
  globalProgress,
  showPattern = true,
  accentColor = ZEHNIX_COLORS.violetPrimary,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const driftX = (frame * 0.25) % 260;
  const driftY = (frame * 0.12) % 260;

  const cornerPos: React.CSSProperties =
    lockupCorner === "top-left"
      ? { top: 34, left: 46 }
      : lockupCorner === "top-right"
      ? { top: 34, right: 46 }
      : lockupCorner === "bottom-left"
      ? { bottom: 42, left: 46 }
      : { bottom: 42, right: 46 };

  return (
    <>
      {showPattern && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            pointerEvents: "none",
            opacity: 0.032,
          }}
        >
          <svg
            width={width + 480}
            height={height + 480}
            style={{ transform: `translate(${-driftX}px, ${-driftY}px)` }}
          >
            <defs>
              <pattern
                id="zx-stealth-grid"
                width="260"
                height="260"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(-18)"
              >
                <text
                  x="20"
                  y="110"
                  fill="#EDE9FE"
                  fontSize="17"
                  fontFamily="monospace"
                  letterSpacing="5"
                >
                  ZEHNIX
                </text>
                <path d="M168 92L152 112H161L168 92Z" fill={ZEHNIX_COLORS.lavender} />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#zx-stealth-grid)" />
          </svg>
        </div>
      )}

      <div
        style={{
          position: "absolute",
          ...cornerPos,
          display: "flex",
          alignItems: "center",
          gap: 10,
          opacity: 0.48,
          pointerEvents: "none",
          direction: "ltr",
        }}
      >
        <Img
          src={staticFile("brand/zehnix_icon_transparent_dark_mode.svg")}
          style={{ height: 18, width: 18, objectFit: "contain" }}
        />
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 12,
            letterSpacing: 3,
            color: "#DDD6FE",
          }}
        >
          {sectionTag}
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          backgroundColor: "rgba(255,255,255,0.05)",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${Math.min(100, Math.max(0, globalProgress * 100))}%`,
            background: `linear-gradient(90deg, ${ZEHNIX_COLORS.violetDeep} 0%, ${accentColor} 75%, ${ZEHNIX_COLORS.lavender} 100%)`,
          }}
        />
      </div>
    </>
  );
};
