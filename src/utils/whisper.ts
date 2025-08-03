// utils/whisper.ts
// src/utils/whisper.ts

let worker: Worker | null = null;

export const initWhisper = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    worker = new Worker(new URL('../workers/whisperWorker.ts', import.meta.url), {
      type: 'module',
    });

    worker.onmessage = (e) => {
      if (e.data.type === 'ready') {
        resolve();
      } else if (e.data.type === 'error') {
        reject(e.data.message);
      }
    };

    worker.postMessage({ type: 'init' });
  });
};

export const transcribeAudio = (audioBuffer: Float32Array): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!worker) return reject('Whisper not initialized');

    worker.onmessage = (e) => {
      if (e.data.type === 'result') {
        resolve(e.data.text);
      } else if (e.data.type === 'error') {
        reject(e.data.message);
      }
    };

    worker.postMessage({ type: 'transcribe', audioBuffer });
  });
};

