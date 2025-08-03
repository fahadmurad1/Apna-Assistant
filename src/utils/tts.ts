// src/utils/tts.ts
export async function speak(text: string) {
  try {
    // Replace this placeholder with your Coqui/WebAssembly TTS logic
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 1;
    speechSynthesis.speak(utterance);
  } catch (error) {
    console.error('TTS Error:', error);
  }
}


