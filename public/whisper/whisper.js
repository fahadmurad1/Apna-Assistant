// Dummy whisper.js
let initialized = false;

export async function initWhisper({ wasmURL, modelURL }) {
  if (initialized) return;
  console.log('Initializing Whisper with:', wasmURL, modelURL);
  // Load WASM and model (not implemented in demo)
  // In real usage, you load and initialize whisper.cpp here
  initialized = true;
}

export async function transcribe(audioData) {
  console.log('Transcribing mock data of length:', audioData.byteLength);

  // Return mock result
  return {
    text: 'This is a dummy transcription result.',
  };
}

export default { initWhisper, transcribe };
