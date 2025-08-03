// workers/whisperWorker.ts

import initWhisper, { createModel } from 'whisper-wasm';

let model: any;

onmessage = async (e) => {
  const { type, audioBuffer } = e.data;

  if (type === 'init') {
    await initWhisper(); // Load WASM
    model = await createModel({
      modelPath: '/whisper/model.bin', // Correct path here
    });
    postMessage({ type: 'ready' });
  }

  if (type === 'transcribe') {
    if (!model) {
      postMessage({ type: 'error', message: 'Model not initialized' });
      return;
    }

    const result = await model.transcribe(audioBuffer);
    postMessage({ type: 'result', text: result.text });
  }
};

