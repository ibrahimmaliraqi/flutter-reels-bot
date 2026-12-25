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

export type CodeExplanation = {
  lines: number[];
  explanation: string;
  highlight: number[];
};

export type ReelProps = {
  topic: string;
  script: string;
  code: string;
  codeExplanation: CodeExplanation[];
  visualResult?: string;
  audioFile: string;
  durationInFrames: number;
};

const ORANGE = "#E8892B";
const BLACK = "#141414";
const PAPER = "#E3D9C3";
const WHITE = "#F2EDDF";
const MUTED = "#A9A9A9";

const CodeLine: React.FC<{
  number: number;
  value: string;
  active: boolean;
}> = ({ number, value, active }) => {
  const colorize = (line: string) => {
    const parts = line.split(
      /(\b(?:void|final|const|var|class|return|import|extends|async|await|true|false|null|Widget|String|int|double|if|else)\b|".*?"|'.*?'|\/\/.*)/g
    );

    return parts.map((part, index) => {
      let color = "#E8E8E8";

      if (/^(void|final|const|var|class|return|import|extends|async|await|if|else)$/.test(part)) {
        color = "#C792EA";
      } else if (/^(Widget|String|int|double)$/.test(part)) {
        color = "#82AAFF";
      } else if (/^".*?"$|^'.*?'$/.test(part)) {
        color = "#C3E88D";
      } else if (part.startsWith("//")) {
        color = "#697B85";
      } else if (/^(true|false|null)$/.test(part)) {
        color = "#F78C6C";
      }

      return (
        <span key={index} style={{ color }}>
          {part}
        </span>
      );
    });
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        minHeight: 39,
        padding: "2px 12px",
        background: active ? "rgba(232,137,43,0.22)" : "transparent",
        borderLeft: active ? `4px solid ${ORANGE}` : "4px solid transparent",
      }}
    >
      <span
        style={{
          width: 40,
          flexShrink: 0,
          color: active ? ORANGE : "#68717D",
          fontSize: 18,
          textAlign: "right",
          marginRight: 18,
        }}
      >
        {number}
      </span>

      <span
        style={{
          color: "#E8E8E8",
          fontSize: 19,
          fontFamily: "DejaVu Sans Mono, monospace",
          whiteSpace: "pre",
        }}
      >
        {colorize(value)}
      </span>
    </div>
  );
};

export const ReelVideo: React.FC<ReelProps> = ({
  topic,
  script,
  code,
  codeExplanation = [],
  visualResult,
  audioFile,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = Math.min(1, frame / durationInFrames);

  const intro = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 90 },
  });

  const titleY = interpolate(intro, [0, 1], [90, 0]);

  const outro = interpolate(
    frame,
    [durationInFrames - fps * 2, durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const codeLines = (code || "// Flutter Code").split("\n");

  const sections = codeExplanation.length
    ? codeExplanation
    : [
        {
          lines: codeLines.map((_, i) => i + 1),
          highlight: [],
          explanation: "دعونا نتعرف على هذا الكود خطوة بخطوة.",
        },
      ];

  const activeIndex = Math.min(
    sections.length - 1,
    Math.floor(progress * sections.length)
  );

  const activeSection = sections[Math.max(0, activeIndex)];

  const activeLines = new Set(
    activeSection?.highlight?.length
      ? activeSection.highlight
      : activeSection?.lines || []
  );

  const seconds = Math.floor(frame / fps);
  const time = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(
    seconds % 60
  ).padStart(2, "0")}`;

  const phoneScale = spring({
    frame: Math.max(0, frame - fps * 2),
    fps,
    config: { damping: 13, stiffness: 80 },
  });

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

      {/* Background texture */}
      <AbsoluteFill
        style={{
          opacity: 0.12,
          backgroundImage:
            "radial-gradient(#141414 0.7px, transparent 0.7px)",
          backgroundSize: "6px 6px",
        }}
      />

      {/* Decorative circle */}
      <div
        style={{
          position: "absolute",
          width: 650,
          height: 650,
          borderRadius: "50%",
          background: ORANGE,
          top: 850,
          left: -400,
          opacity: 0.8,
        }}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 65,
          left: 65,
          right: 65,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 23,
          fontWeight: 900,
          letterSpacing: 1,
        }}
      >
        <span>FLUTTER / DEVELOPMENT</span>
        <span style={{ color: ORANGE }}>● IM</span>
      </div>

      {/* Topic */}
      <div
        style={{
          position: "absolute",
          top: 160,
          left: 65,
          right: 65,
          transform: `translateY(${titleY}px)`,
          opacity: intro,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: BLACK,
            color: WHITE,
            padding: "10px 20px",
            fontSize: 22,
            fontWeight: 900,
            transform: "rotate(-2deg)",
            marginBottom: 20,
          }}
        >
          FLUTTER TUTORIAL
        </div>

        <div
          style={{
            fontSize: 68,
            fontWeight: 1000,
            lineHeight: 1.4,
            direction: "rtl",
            textAlign: "right",
          }}
        >
          {topic}
        </div>

        <div
          style={{
            width: 180,
            height: 10,
            background: ORANGE,
            marginTop: 18,
            marginLeft: "auto",
          }}
        />
      </div>

      {/* Code editor */}
      <div
        style={{
          position: "absolute",
          top: 480,
          left: 55,
          right: 55,
          height: 610,
          background: "#171B24",
          border: `4px solid ${BLACK}`,
          boxShadow: "13px 15px 0px #141414",
          overflow: "hidden",
        }}
      >
        {/* Editor toolbar */}
        <div
          style={{
            height: 60,
            background: "#252B36",
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            gap: 10,
          }}
        >
          <span style={{ color: "#FF5F57", fontSize: 24 }}>●</span>
          <span style={{ color: "#FEBC2E", fontSize: 24 }}>●</span>
          <span style={{ color: "#28C840", fontSize: 24 }}>●</span>

          <span
            style={{
              color: "#C5CBD5",
              fontSize: 18,
              marginLeft: 18,
            }}
          >
            main.dart
          </span>

          <span
            style={{
              marginLeft: "auto",
              color: ORANGE,
              fontSize: 17,
              fontWeight: 900,
            }}
          >
            DART
          </span>
        </div>

        {/* Code */}
        <div style={{ paddingTop: 16 }}>
          {codeLines.slice(0, 14).map((line, index) => (
            <CodeLine
              key={index}
              number={index + 1}
              value={line || " "}
              active={activeLines.has(index + 1)}
            />
          ))}
        </div>

        {codeLines.length > 14 && (
          <div
            style={{
              padding: "12px 25px",
              color: MUTED,
              fontSize: 16,
            }}
          >
            + {codeLines.length - 14} more lines
          </div>
        )}
      </div>

      {/* Explanation */}
      <div
        style={{
          position: "absolute",
          top: 1140,
          left: 65,
          right: 65,
          minHeight: 180,
          background: WHITE,
          border: `4px solid ${BLACK}`,
          boxShadow: "9px 10px 0px #141414",
          padding: 25,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            color: ORANGE,
            fontSize: 20,
            fontWeight: 900,
            marginBottom: 15,
            textAlign: "right",
          }}
        >
          {`// STEP ${String(activeIndex + 1).padStart(2, "0")}`}
        </div>

        <div
          style={{
            fontSize: 29,
            fontWeight: 900,
            lineHeight: 1.6,
            textAlign: "right",
            direction: "rtl",
          }}
        >
          {activeSection?.explanation || "شرح هذا الجزء من الكود."}
        </div>
      </div>

      {/* Phone preview */}
      <div
        style={{
          position: "absolute",
          top: 1390,
          left: 65,
          right: 65,
          height: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
          transform: `scale(${interpolate(phoneScale, [0, 1], [0.85, 1])})`,
        }}
      >
        <div
          style={{
            width: 145,
            height: 255,
            border: `7px solid ${BLACK}`,
            borderRadius: 28,
            background: "#FFFFFF",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 10,
            boxShadow: "8px 9px 0px #141414",
          }}
        >
          <div
            style={{
              width: 45,
              height: 6,
              borderRadius: 10,
              background: BLACK,
              marginBottom: 20,
            }}
          />

          <div
            style={{
              background: ORANGE,
              width: 80,
              height: 65,
              borderRadius: 12,
              marginBottom: 15,
            }}
          />

          <div style={{ width: 85, height: 8, background: "#333", marginBottom: 8 }} />
          <div style={{ width: 65, height: 7, background: "#AAA", marginBottom: 8 }} />
          <div style={{ width: 75, height: 7, background: "#AAA" }} />
        </div>

        <div style={{ flex: 1, textAlign: "right", direction: "rtl" }}>
          <div
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: ORANGE,
              marginBottom: 15,
            }}
          >
            VISUAL RESULT
          </div>

          <div style={{ fontSize: 27, fontWeight: 900, lineHeight: 1.5 }}>
            {visualResult || "هذه معاينة توضيحية لنتيجة الكود داخل التطبيق."}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 65,
          left: 65,
          right: 65,
        }}
      >
        <div
          style={{
            height: 8,
            background: "#B7AD99",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress * 100}%`,
              background: ORANGE,
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            fontWeight: 900,
          }}
        >
          <span>{time}</span>
          <span>FLUTTER TIPS</span>
          <span style={{ color: ORANGE }}>IM</span>
        </div>
      </div>

      {/* Outro fade */}
      <AbsoluteFill
        style={{
          background: BLACK,
          opacity: outro * 0.9,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
