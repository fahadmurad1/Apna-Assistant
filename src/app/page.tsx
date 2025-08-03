/* Directory: src */

/* File: src/app/page.tsx */
// src/app/page.tsx
'use client';

import Recorder from '@/src/components/Recorder';
import './globals.css'; // ✅ Tailwind must be applied globally


export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gray-100">
      <h1 style={{backgroundColor:"red",  alignItems: 'center',
        justifyContent: 'center',}}>Whisper Voice Assistant</h1>
      <Recorder />
    </main>
  );
}

