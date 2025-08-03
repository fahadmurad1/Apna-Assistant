'use client';

import React, { useRef, useState } from 'react';
import { getChatResponse } from '@/src/utils/openai';
import { transcribeAudio } from '@/src/utils/whisper';
import { speak } from '@/src/utils/tts';
import { Mic, Square } from 'lucide-react';

export default function Recorder() {
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);

  const startRecording = async () => {
    setTranscript('');
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);
    audioChunksRef.current = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        audioChunksRef.current.push(event.data);
      }
    };

    mediaRecorder.onstop = async () => {
      setLoading(true);
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });

      try {
        const arrayBuffer = await audioBlob.arrayBuffer();
        const audioContext = new AudioContext();
        const decodedAudio = await audioContext.decodeAudioData(arrayBuffer);
        const float32Data = decodedAudio.getChannelData(0);

        const userText = await transcribeAudio(float32Data);
        setTranscript(`🗣 You: ${userText}`);

        const reply = await getChatResponse(userText);
        setTranscript((prev) => `${prev}\n\n🤖 ChatGPT: ${reply}`);
        speak(reply);
      } catch (error) {
        console.error('Error during transcription or chat:', error);
        setTranscript('❌ Error during transcription or chat.');
      } finally {
        setLoading(false);
      }
    };

    mediaRecorderRef.current = mediaRecorder;
    mediaRecorder.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#000',
        color: '#fff',
        padding: '16px',
        textAlign: 'center',
      }}
    >
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '32px' }}>
        Apna Assistant
      </h1>
      <h4>just say hello</h4><br></br>

      <button
        onClick={recording ? stopRecording : startRecording}
        disabled={loading}
        style={{
          width: '128px',
          height: '128px',
          borderRadius: '9999px',
          backgroundColor: recording ? '#dc2626' : '#2563eb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 15px rgba(0,0,0,0.2)',
          transition: 'transform 0.2s ease-in-out',
          transform: loading ? 'scale(1)' : 'scale(1.05)',
          opacity: loading ? 0.5 : 1,
          cursor: loading ? 'not-allowed' : 'pointer',
        }}
      >
        {recording ? <Square size={48} color="#fff" /> : <Mic size={48} color="#fff" />}
      </button>

      {loading && (
        <p style={{ marginTop: '24px', fontSize: '0.875rem', color: '#ccc' }}>
          ⏳ Processing...
        </p>
      )}

      {transcript && (
        <div
          style={{
            marginTop: '24px',
            maxWidth: '720px',
            backgroundColor: '#111827',
            padding: '16px',
            borderRadius: '8px',
            border: '1px solid #374151',
            textAlign: 'left',
            whiteSpace: 'pre-wrap',
            fontSize: '0.875rem',
          }}
        >
          {transcript}
        </div>
      )}
    </div>
  );
}
