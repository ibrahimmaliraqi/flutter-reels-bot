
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
        script: "في هذا الدرس نتعلم Provider.",
        code: `void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      home: Scaffold(
        body: Center(
          child: Text("Hello Flutter"),
        ),
      ),
    );
  }
}`,
        codeExplanation: [
          {
            lines: [1, 2],
            highlight: [1, 2],
            explanation: "نبدأ تشغيل تطبيق Flutter باستخدام runApp.",
          },
          {
            lines: [4, 5, 6],
            highlight: [4, 5, 6],
            explanation: "ننشئ الكلاس الرئيسي للتطبيق.",
          },
        ],
        visualResult: "واجهة تطبيق Flutter بسيطة.",
        audioFile: "voice.mp3",
        durationInFrames: 900,
      }}
      calculateMetadata={({ props }) => ({
        durationInFrames: props.durationInFrames,
      })}
    />
  );
};
