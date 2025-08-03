// src/utils/openai.ts

export async function getChatResponse(prompt: string): Promise<string> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    throw new Error('Failed to get ChatGPT response');
  }

  const data = await response.json();
  return data.response;
}
