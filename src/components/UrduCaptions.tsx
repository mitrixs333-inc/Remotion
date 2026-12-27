import React, { useMemo } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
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

export const UrduCaptions: React.FC<Props> = ({
  captions,
  accentColor = "#00F0FF",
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
  const translateY = interpolate(enter, [0, 1], [18, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  const joined = activePage.words.map((w) => w.text.trim()).join(" ");
  const isUrdu = containsArabicScript(joined);
  const fontSize = isVertical ? (isUrdu ? 54 : 46) : (isUrdu ? 46 : 40);

  return (
    <div
      style={{
        position: "absolute",
        left: isVertical ? 48 : 110,
        right: isVertical ? 48 : 110,
        bottom: isVertical ? (hasVideoBackground ? 210 : 180) : hasVideoBackground ? 70 : 96,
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
              ? "18px 30px"
              : "16px 34px",
          borderRadius: 24,
          background: hasVideoBackground ? "rgba(7, 10, 18, 0.78)" : "rgba(12, 18, 30, 0.68)",
          border: `1px solid rgba(255, 255, 255, 0.16)`,
          boxShadow: `0 18px 50px rgba(0, 0, 0, 0.52), 0 0 28px ${accentColor}22`,
          backdropFilter: "blur(14px)",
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
              style={{
                display: "inline-block",
                fontFamily: wordIsLatin ? SANS_FONT : URDU_FONT,
                fontWeight: wordIsLatin ? 700 : 400,
                fontSize: wordIsLatin && isUrdu ? fontSize * 0.78 : fontSize,
                color: isCurrent ? accentColor : isSpoken ? "#F8FAFC" : "rgba(226, 232, 240, 0.62)",
                textShadow: isCurrent
                  ? `0 0 18px ${accentColor}99, 0 2px 10px rgba(0,0,0,0.85)`
                  : "0 2px 8px rgba(0,0,0,0.7)",
                transform: isCurrent ? "scale(1.06)" : "scale(1)",
                transition: "none",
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
