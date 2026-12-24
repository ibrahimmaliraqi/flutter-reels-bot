
import React from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";

export type ReelProps = {
  topic: string;
  script: string;
  audioFile: string;
  durationInFrames: number;
};

export const ReelVideo: React.FC<ReelProps> = ({
  topic,
  script,
  audioFile,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const titleOpacity = interpolate(
    frame,
    [0, fps * 0.6],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  const scrollY = interpolate(
    frame,
    [fps * 1, durationInFrames],
    [0, -320],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#090d16",
        color: "#f8fafc",
        fontFamily: "DejaVu Sans, Arial, sans-serif",
        padding: 64,
        direction: "rtl",
        justifyContent: "space-between",
      }}
    >
      <Audio src={staticFile(audioFile)} />

      <div
        style={{
          opacity: titleOpacity,
          border: "2px solid #38bdf8",
          borderRadius: 24,
          padding: 32,
          backgroundColor: "#111827",
        }}
      >
        <div
          style={{
            color: "#38bdf8",
            fontSize: 28,
            marginBottom: 10,
          }}
        >
          Flutter Reel
        </div>

        <h1
          style={{
            fontSize: 52,
            lineHeight: 1.35,
            margin: 0,
          }}
        >
          {topic}
        </h1>
      </div>

      <div style={{ overflow: "hidden", height: 980 }}>
        <p
          style={{
            fontSize: 40,
            lineHeight: 1.75,
            transform: `translateY(${scrollY}px)`,
            margin: 0,
          }}
        >
          {script}
        </p>
      </div>

      <div
        style={{
          fontSize: 26,
          color: "#94a3b8",
          textAlign: "center",
        }}
      >
        Flutter Tips
      </div>
    </AbsoluteFill>
  );
};
