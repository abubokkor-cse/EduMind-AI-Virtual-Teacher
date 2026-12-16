# Contributing to EduMind — AI Virtual Teacher

We welcome contributions across Gemini Live API voice conversation, real-time 3D avatar lip-sync, new language viseme modules (`modules/lipsync-*.mjs`), learning modes, accessibility, and tests!

## Quick Start

```bash
git clone https://github.com/abubokkor-cse/EduMind-AI-Virtual-Teacher.git
cd EduMind-AI-Virtual-Teacher
npm test
```

## Key Modules

- `modules/liveChat.js` — Gemini Live API WebSocket client, audio recorder, and session controller
- `modules/geminiLipSyncBridge.js` — Zero-dependency PCM16-to-viseme lip-sync bridge for 3D avatars (TalkingHead / Three.js / ARKit morph targets)
- `modules/playback-worklet.js` — Web Audio `AudioWorkletProcessor` for low-latency PCM16 playback
- `modules/edumindHead.js` & `modules/lipsync-*.mjs` — 3D avatar renderer and language-specific viseme mappers
- `tests/` — Zero-dependency Node.js test suite (`npm test`)

## Pull Request Checklist

1. Create a focused branch (`fix/...` or `feat/...`) from `main`.
2. Add or update unit tests in `tests/` and verify `npm test` passes.
3. Never commit API keys, Firebase service accounts, or Stripe secrets.
4. Reference the related issue (`Closes #<number>`) in your PR description.
