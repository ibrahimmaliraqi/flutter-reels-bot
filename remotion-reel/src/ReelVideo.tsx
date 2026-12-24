
import React from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";

export type ReelProps = {
  topic: string;
  script: string;
  audioFile: string;
  durationInFrames: number;
};

const ORANGE = "#E8892B";
const BLACK = "#141414";
const PAPER = "#E3D9C3";
const WHITE = "#F2EDDF";

export const ReelVideo: React.FC<ReelProps> = ({
  topic,
  script,
  audioFile,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const intro = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const titleY = interpolate(intro, [0, 1], [100, 0]);

  const progress = frame / durationInFrames;

  const words = script.trim().split(/\s+/).filter(Boolean);
  const chunkSize = 9;
  const chunks = [];

  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize).join(" "));
  }

  const activeIndex = Math.min(
    chunks.length - 1,
    Math.floor(progress * chunks.length)
  );

  const activeText = chunks[Math.max(0, activeIndex)] || script;

  const sceneScale = interpolate(
    frame % (fps * 4),
    [0, fps * 4],
    [1, 1.035]
  );

  const time = new Date(
    Math.floor(frame / fps) * 1000
  ).toISOString().substring(14, 19);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPER,
        color: BLACK,
        fontFamily: "Noto Sans Arabic, DejaVu Sans, Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(audioFile)} />

      {/* Paper texture */}
      <AbsoluteFill
        style={{
          opacity: 0.12,
          backgroundImage:
            "radial-gradient(#141414 0.7px, transparent 0.7px)",
          backgroundSize: "5px 5px",
        }}
      />

      {/* Decorative orange circle */}
      <div
        style={{
          position: "absolute",
          width: 620,
          height: 620,
          borderRadius: "50%",
          backgroundColor: ORANGE,
          top: 430,
          left: -300,
          opacity: 0.9,
        }}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 75,
          left: 65,
          right: 65,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 23,
          fontWeight: 900,
          letterSpacing: 1,
        }}
      >
        <span>FLUTTER — MADE WITH A PROMPT</span>
        <span style={{ color: ORANGE }}>●</span>
      </div>

      {/* Topic */}
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 65,
          right: 65,
          transform: `translateY(${titleY}px)`,
          opacity: intro,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: BLACK,
            color: WHITE,
            padding: "12px 22px",
            fontSize: 25,
            fontWeight: 900,
            marginBottom: 30,
            transform: "rotate(-2deg)",
          }}
        >
          FLUTTER TUTORIAL
        </div>

        <div
          style={{
            fontSize: 88,
            fontWeight: 1000,
            lineHeight: 1.35,
            direction: "rtl",
            textAlign: "right",
            wordBreak: "break-word",
          }}
        >
          {topic}
        </div>

        <div
          style={{
            width: 220,
            height: 13,
            backgroundColor: ORANGE,
            marginTop: 28,
            marginLeft: "auto",
          }}
        />
      </div>

      {/* Main animated card */}
      <div
        style={{
          position: "absolute",
          left: 65,
          right: 65,
          bottom: 390,
          minHeight: 400,
          padding: 42,
          backgroundColor: WHITE,
          border: `5px solid ${BLACK}`,
          boxShadow: "16px 18px 0px #141414",
          transform: `scale(${sceneScale})`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontSize: 23,
            fontWeight: 900,
            color: ORANGE,
            marginBottom: 25,
            textAlign: "right",
          }}
        >
          {`// LESSON ${String(activeIndex + 1).padStart(2, "0")}`}
        </div>

        <div
          key={activeIndex}
          style={{
            fontSize: 53,
            fontWeight: 900,
            lineHeight: 1.7,
            direction: "rtl",
            textAlign: "right",
          }}
        >
          {activeText}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: 25,
          }}
        >
          <span
            style={{
              backgroundColor: ORANGE,
              color: BLACK,
              padding: "10px 25px",
              fontSize: 22,
              fontWeight: 900,
              transform: "rotate(-2deg)",
            }}
          >
            KEEP LEARNING
          </span>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 65,
          right: 65,
        }}
      >
        <div
          style={{
            height: 9,
            backgroundColor: "#B7AD99",
            marginBottom: 25,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress * 100}%`,
              backgroundColor: ORANGE,
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 25,
            fontWeight: 900,
          }}
        >
          <span>{time}</span>
          <span>FLUTTER TIPS</span>
          <span style={{ color: ORANGE }}>IM</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
