
import React from "react";
import { Composition } from "remotion";
import { ReelVideo, ReelProps } from "./ReelVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition<ReelProps>
      id="FlutterReel"
      component={ReelVideo}
      durationInFrames={900}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        topic: "استخدام Provider في Flutter",
        script: "في هذا الدرس نتعلم Provider...",
        audioFile: "voice.mp3",
        durationInFrames: 900,
      }}
      calculateMetadata={({ props }) => {
        return {
          durationInFrames: props.durationInFrames,
        };
      }}
    />
  );
};
