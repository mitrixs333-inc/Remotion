import React from "react";
import { useVideoConfig } from "remotion";
import { SANS_FONT } from "../fonts";

type Props = {
  text?: string;
  accentColor?: string;
  opacity?: number;
  showBadge?: boolean;
};

export const ZehnixWatermark: React.FC<Props> = ({
  text = "ZEHNIX",
  accentColor = "#00F0FF",
  opacity = 0.08,
  showBadge = true,
}) => {
  const { width, height } = useVideoConfig();
  const isVertical = height > width;
  const emblemSize = isVertical ? Math.round(width * 0.52) : Math.round(height * 0.42);
  const badgePad = isVertical ? 40 : 38;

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
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon
            points="60,8 106,34 106,86 60,112 14,86 14,34"
            stroke="#E5E7EB"
            strokeWidth="2.5"
          />
          <path
            d="M36 38H84L40 82H84"
            stroke={accentColor}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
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
            padding: isVertical ? "10px 18px" : "8px 16px",
            borderRadius: 999,
            background: "rgba(10, 14, 24, 0.55)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            backdropFilter: "blur(10px)",
            pointerEvents: "none",
          }}
        >
          <svg
            width={20}
            height={20}
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon
              points="60,8 106,34 106,86 60,112 14,86 14,34"
              stroke="#E5E7EB"
              strokeWidth="6"
            />
            <path
              d="M36 38H84L40 82H84"
              stroke={accentColor}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{
              fontFamily: SANS_FONT,
              fontSize: isVertical ? 22 : 18,
              fontWeight: 700,
              letterSpacing: 3,
              color: "rgba(241, 245, 249, 0.88)",
            }}
          >
            {text}
          </span>
        </div>
      ) : null}
    </>
  );
};
