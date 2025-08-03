// src/utils/audio.ts

/**
 * Converts a Blob (e.g., from MediaRecorder) to Float32Array
 * for Whisper transcription. Uses AudioContext to decode.
 */
export const blobToFloat32Array = async (blob: Blob): Promise<Float32Array> => {
  const arrayBuffer = await blob.arrayBuffer(); // Convert blob to ArrayBuffer

  const audioContext = new AudioContext();
  const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

  // Whisper works best with mono (1 channel) audio, use channel 0
  const float32Array = audioBuffer.getChannelData(0);

  return float32Array;
};
