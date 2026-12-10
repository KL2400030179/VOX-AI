import type { ChatRequest, ChatResponse } from '../types';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');
const CHAT_URL = API_BASE_URL ? `${API_BASE_URL}/api/chat` : '/api/chat';

export async function sendChatMessage(payload: ChatRequest): Promise<ChatResponse> {
  const response = await fetch(CHAT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error('Unable to reach the Voxa AI backend.');
  }

  return response.json();
}
