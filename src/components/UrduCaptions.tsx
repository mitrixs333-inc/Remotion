import React, { useMemo } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import { ZEHNIX_COLORS } from "../brand";
import { SANS_FONT, URDU_FONT } from "../fonts";

type Props = {
  captions: Caption[];
  accentColor?: string;
  maxWordsPerPage?: number;
  hasVideoBackground?: boolean;
};

type CaptionPage = {
  words: Caption[];
  startMs: number;
  endMs: number;
};

const buildPages = (captions: Caption[], maxWords: number): CaptionPage[] => {
  const clean = captions.filter((c) => c.text.trim().length > 0);
  const pages: CaptionPage[] = [];
  let bucket: Caption[] = [];

  for (const item of clean) {
    const prev = bucket[bucket.length - 1];
    const bigGap = prev ? item.startMs - prev.endMs > 900 : false;
    const endedSentence = prev ? /[۔؟?!.]$/.test(prev.text.trim()) : false;

    if (bucket.length > 0 && (bucket.length >= maxWords || bigGap || endedSentence)) {
      pages.push({
        words: bucket,
        startMs: bucket[0].startMs,
        endMs: bucket[bucket.length - 1].endMs,
      });
      bucket = [];
    }
    bucket.push(item);
  }

  if (bucket.length > 0) {
    pages.push({
      words: bucket,
      startMs: bucket[0].startMs,
      endMs: bucket[bucket.length - 1].endMs,
    });
  }
  return pages;
};

const containsArabicScript = (txt: string): boolean =>
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(txt);

// Solid opaque studio surface (NO backdropFilter blur -> ~4x faster headless Colab renders)
export const UrduCaptions: React.FC<Props> = ({
  captions,
  accentColor = ZEHNIX_COLORS.violetLight,
  maxWordsPerPage = 5,
  hasVideoBackground = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;
  const currentMs = (frame / fps) * 1000;

  const pages = useMemo(
    () => buildPages(captions, Math.max(2, maxWordsPerPage)),
    [captions, maxWordsPerPage]
  );

  const activePage = pages.find(
    (p, idx) =>
      currentMs >= p.startMs - 80 &&
      currentMs <= (pages[idx + 1] ? Math.min(p.endMs + 450, pages[idx + 1].startMs - 40) : p.endMs + 600)
  );

  if (!activePage) return null;

  const pageStartFrame = Math.max(0, Math.floor((activePage.startMs / 1000) * fps));
  const enter = spring({
    frame: frame - pageStartFrame,
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.7 },
  });
  const translateY = interpolate(enter, [0, 1], [16, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  const joined = activePage.words.map((w) => w.text.trim()).join(" ");
  const isUrdu = containsArabicScript(joined);
  const fontSize = isVertical ? (isUrdu ? 54 : 46) : isUrdu ? 46 : 40;

  return (
    <div
      style={{
        position: "absolute",
        left: isVertical ? 48 : 110,
        right: isVertical ? 48 : 110,
        bottom: isVertical ? (hasVideoBackground ? 210 : 180) : hasVideoBackground ? 68 : 92,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        dir={isUrdu ? "rtl" : "ltr"}
        style={{
          transform: `translateY(${translateY}px)`,
          opacity,
          maxWidth: isVertical ? "94%" : "82%",
          padding: isUrdu
            ? isVertical
              ? "18px 34px 26px 34px"
              : "14px 36px 22px 36px"
            : isVertical
            ? "16px 30px"
            : "14px 34px",
          borderRadius: 20,
          backgroundColor: hasVideoBackground ? "rgba(14, 13, 21, 0.94)" : "rgba(17, 15, 27, 0.94)",
          border: `1px solid ${ZEHNIX_COLORS.borderSubtle}`,
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.52)",
          textAlign: "center",
          fontFamily: isUrdu ? URDU_FONT : SANS_FONT,
          fontSize,
          lineHeight: isUrdu ? 2.2 : 1.38,
          fontWeight: isUrdu ? 400 : 700,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          columnGap: isUrdu ? 14 : 10,
          rowGap: isUrdu ? 6 : 4,
        }}
      >
        {activePage.words.map((wordObj, idx) => {
          const wordText = wordObj.text.trim();
          const isCurrent = currentMs >= wordObj.startMs - 30 && currentMs <= wordObj.endMs + 40;
          const isSpoken = currentMs > wordObj.endMs + 40;
          const wordIsLatin = !containsArabicScript(wordText);

          return (
            <span
              key={`${wordObj.startMs}-${idx}`}
              dir={wordIsLatin ? "ltr" : undefined}
              style={{
                display: "inline-block",
                unicodeBidi: wordIsLatin && isUrdu ? "isolate" : undefined,
                fontFamily: wordIsLatin ? SANS_FONT : URDU_FONT,
                fontWeight: wordIsLatin ? 700 : 400,
                fontSize: wordIsLatin && isUrdu ? fontSize * 0.78 : fontSize,
                color: isCurrent
                  ? accentColor
                  : isSpoken
                  ? ZEHNIX_COLORS.platinumLight
                  : "rgba(237, 231, 246, 0.62)",
                transform: isCurrent ? "scale(1.05)" : "scale(1)",
              }}
            >
              {wordText}
            </span>
          );
        })}
      </div>
    </div>
  );
};
