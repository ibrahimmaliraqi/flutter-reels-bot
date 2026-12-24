
import React from "react";
import { Composition, getAudioDurationInSeconds } from "remotion";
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
      }}
      calculateMetadata={async ({ props }) => {
        const duration = await getAudioDurationInSeconds(
          `public/${props.audioFile}`
        );

        return {
          durationInFrames: Math.max(30, Math.ceil(duration * 30)),
        };
      }}
    />
  );
};
