# Whisper Voice Assistant (Next.js + TypeScript)

A fully client-side voice assistant app built with **Next.js 15 App Router**, **TypeScript**, and **Web APIs**. It records your voice, transcribes it locally using Whisper WASM, sends it to ChatGPT, and plays back the response using a local TTS engine (Coqui-style).

---

## ✅ Features

- 🎙 Record audio using browser mic
- 🧠 Transcribe voice locally with Whisper WASM (Web Worker)
- 🤖 Get smart replies from OpenAI ChatGPT
- 🔊 Speak reply with local Text-to-Speech
- 🚫 Works offline after first load (except OpenAI API)
- 💬 Minimal UI using inline styles (no Tailwind)

---

## 📁 Folder Structure

whisper-voice-assistant/
├── app/
│ ├── page.tsx # Entry point
│ └── globals.css # Basic global styles
├── components/
│ └── Recorder.tsx # Main recorder UI + logic
├── utils/
│ ├── openai.ts # ChatGPT API call
│ ├── tts.ts # Local TTS logic
│ └── whisper.ts # Whisper STT logic
├── public/
│ └── whisper.wasm # WASM file (put your actual Whisper WASM here)
├── README.md # Project instructions
├── package.json
└── tsconfig.json



---

## 🚀 Getting Started

### 1. Clone the Repo


git clone https://github.com/your-username/whisper-voice-assistant.git
cd whisper-voice-assistant
2. Install Dependencies

npm install
You do NOT need Tailwind CSS. We use inline styles instead.

3. Run the Development Server

npm run dev
Open your browser and navigate to http://localhost:3000.

