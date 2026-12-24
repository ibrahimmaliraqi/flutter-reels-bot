import argparse
import asyncio
import edge_tts


async def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--text", required=True)
    parser.add_argument("--out", default="voice.mp3")
    parser.add_argument("--voice", default="ar-SA-HamedNeural")
    args = parser.parse_args()

    communicate = edge_tts.Communicate(text=args.text, voice=args.voice)
    await communicate.save(args.out)


if __name__ == "__main__":
    asyncio.run(main())
