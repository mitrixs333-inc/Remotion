import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ZEHNIX_COLORS, ZEHNIX_SVG_PATHS } from "../brand";

export const ZehnixLogoIdent: React.FC<{
  size?: number;
  loopOnly?: boolean;
  startDelay?: number;
  idPrefix?: string;
  accentColor?: string;
}> = ({
  size = 420,
  loopOnly = false,
  startDelay = 0,
  idPrefix = "zx",
  accentColor = ZEHNIX_COLORS.violetPrimary,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = Math.max(0, rawFrame - startDelay);

  const strokeDraw = loopOnly
    ? 1
    : interpolate(frame, [0, Math.round(fps * 1.05)], [0, 1], { extrapolateRight: "clamp" });

  const fillReveal = loopOnly
    ? 1
    : interpolate(frame, [Math.round(fps * 0.65), Math.round(fps * 1.45)], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const barSpring = loopOnly
    ? 1
    : spring({
        frame: Math.max(0, frame - Math.round(fps * 0.8)),
        fps,
        durationInFrames: Math.round(fps * 0.85),
        config: { damping: 20, stiffness: 120 },
      });

  const shardEnter = loopOnly
    ? 1
    : spring({
        frame: Math.max(0, frame - Math.round(fps * 1.05)),
        fps,
        durationInFrames: Math.round(fps * 1.0),
        config: { damping: 18, stiffness: 105 },
      });

  // Seamless 5.0s loop scaled cleanly to any fps (24 / 30 / 60)
  const loopFrames = Math.max(1, Math.round(fps * 5));
  const loopT = ((rawFrame % loopFrames) / loopFrames) * Math.PI * 2;
  const sweepFrames = Math.max(1, Math.round(fps * 4));
  const shardSweep = ((rawFrame % sweepFrames) / sweepFrames) * 520 - 110;

  const slashPhase = (rawFrame % sweepFrames) / sweepFrames;
  const slashOffsetX =
    slashPhase < 0.45
      ? interpolate(slashPhase, [0, 0.45], [-64, 34])
      : slashPhase < 0.55
      ? 34
      : interpolate(slashPhase, [0.55, 1.0], [34, -64]);

  const slashOpacity = interpolate(Math.abs(slashOffsetX), [0, 50, 68], [1, 0.9, 0.45], {
    extrapolateRight: "clamp",
  });

  const sheenFrames = Math.max(1, Math.round(fps * 5.5));
  const metalSheenX = ((rawFrame % sheenFrames) / sheenFrames) * 1400 - 300;
  const breathY = Math.sin(loopT) * 3.5;
  const shardFloatX = loopOnly || frame > fps * 2 ? Math.sin(loopT) * 5.0 : 0;
  const shardFloatY = loopOnly || frame > fps * 2 ? Math.sin(loopT) * -2.8 : 0;

  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${breathY}px)`,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="80 140 840 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: "visible" }}
      >
        <defs>
          <clipPath id={`${idPrefix}-clip-main`}>
            <path d={ZEHNIX_SVG_PATHS.mainFrame} fillRule="evenodd" />
          </clipPath>
          <clipPath id={`${idPrefix}-clip-bar`}>
            <path d={ZEHNIX_SVG_PATHS.bottomBar} />
          </clipPath>
          <clipPath id={`${idPrefix}-clip-shard`}>
            <path d={ZEHNIX_SVG_PATHS.violetShard} />
          </clipPath>
          <clipPath id={`${idPrefix}-clip-aperture`}>
            <path d={ZEHNIX_SVG_PATHS.apertureClip} />
          </clipPath>

          <linearGradient id={`${idPrefix}-platinum`} x1="120" y1="200" x2="880" y2="780" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={ZEHNIX_COLORS.platinumLight} />
            <stop offset="48%" stopColor={ZEHNIX_COLORS.platinumMid} />
            <stop offset="100%" stopColor={ZEHNIX_COLORS.platinumMuted} />
          </linearGradient>

          <linearGradient id={`${idPrefix}-violet`} x1="355" y1="685" x2="735" y2="482" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={ZEHNIX_COLORS.violetDeep} />
            <stop offset="55%" stopColor={accentColor} />
            <stop offset="100%" stopColor={ZEHNIX_COLORS.violetLight} />
          </linearGradient>

          <linearGradient id={`${idPrefix}-sheen`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.46" />
            <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${idPrefix}-shard-pulse`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={ZEHNIX_COLORS.lavender} stopOpacity="0" />
            <stop offset="50%" stopColor="#EDE9FE" stopOpacity="0.88" />
            <stop offset="100%" stopColor={ZEHNIX_COLORS.lavender} stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d={ZEHNIX_SVG_PATHS.mainFrame}
          fillRule="evenodd"
          fill={`url(#${idPrefix}-platinum)`}
          fillOpacity={fillReveal}
          stroke={ZEHNIX_COLORS.platinumMid}
          strokeWidth={strokeDraw < 1 ? 3 : 0}
          strokeDasharray={4200}
          strokeDashoffset={4200 * (1 - strokeDraw)}
        />
        {fillReveal > 0.2 && (
          <g clipPath={`url(#${idPrefix}-clip-main)`} opacity={fillReveal}>
            <rect
              x={metalSheenX}
              y={180}
              width={180}
              height={660}
              fill={`url(#${idPrefix}-sheen)`}
              transform="rotate(24 500 500)"
            />
          </g>
        )}

        <g
          style={{
            transform: `translateX(${(1 - barSpring) * 72}px)`,
            opacity: interpolate(barSpring, [0, 0.4, 1], [0, 0.85, 1]),
          }}
        >
          <path
            d={ZEHNIX_SVG_PATHS.bottomBar}
            fill={`url(#${idPrefix}-platinum)`}
            fillOpacity={fillReveal}
            stroke={ZEHNIX_COLORS.platinumMid}
            strokeWidth={strokeDraw < 1 ? 2.5 : 0}
            strokeDasharray={950}
            strokeDashoffset={950 * (1 - barSpring)}
          />
          {fillReveal > 0.2 && (
            <g clipPath={`url(#${idPrefix}-clip-bar)`} opacity={fillReveal}>
              <rect
                x={metalSheenX}
                y={580}
                width={180}
                height={150}
                fill={`url(#${idPrefix}-sheen)`}
                transform="rotate(24 500 500)"
              />
            </g>
          )}
        </g>

        <g
          style={{
            transform: `translate(${(1 - shardEnter) * -90 + shardFloatX}px, ${(1 - shardEnter) * 48 + shardFloatY}px)`,
            opacity: interpolate(shardEnter, [0, 0.35, 1], [0, 0.9, 1]),
          }}
        >
          <path d={ZEHNIX_SVG_PATHS.violetShard} fill={`url(#${idPrefix}-violet)`} />
          <g clipPath={`url(#${idPrefix}-clip-shard)`}>
            <rect
              x={310 + shardSweep}
              y={420}
              width={96}
              height={340}
              fill={`url(#${idPrefix}-shard-pulse)`}
              transform="rotate(-26 500 580)"
            />
          </g>
        </g>

        <g clipPath={`url(#${idPrefix}-clip-aperture)`}>
          <g
            style={{
              transform: `translateX(${slashOffsetX}px)`,
              opacity: fillReveal * slashOpacity,
            }}
          >
            <path d={ZEHNIX_SVG_PATHS.apertureSlash} fill={ZEHNIX_COLORS.lavender} />
          </g>
          <g
            style={{
              transform: `translateX(${slashOffsetX - 28}px)`,
              opacity: fillReveal * slashOpacity * 0.25,
            }}
          >
            <path d={ZEHNIX_SVG_PATHS.apertureSlash} fill={ZEHNIX_COLORS.violetLight} />
          </g>
        </g>
      </svg>
    </div>
  );
};
