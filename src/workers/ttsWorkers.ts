// workers/ttsWorker.ts
self.onmessage = async (event) => {
  const { text } = event.data;

  // Use SpeechSynthesis API (browser-based TTS)
  const utterance = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(utterance);
};
