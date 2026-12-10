import { useState } from 'react';
import { Mic, Send, Square, Trash2 } from 'lucide-react';
import { sendChatMessage } from '../services/api';
import type { ChatMessage } from '../types';

const initialMessages: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    content: 'Hello! I am Voxa AI. You can ask me about weather, search the web, calculate values, create notes, or set reminders.',
    createdAt: new Date().toISOString()
  }
];

export default function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'LISTENING' | 'PROCESSING' | 'SPEAKING' | 'ERROR'>('IDLE');
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input.trim(),
      createdAt: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setStatus('PROCESSING');
    setLoading(true);

    try {
      const result = await sendChatMessage({ message: userMessage.content, conversation_id: 'demo-conversation', user_id: 'demo-user' });
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: result.reply,
        createdAt: new Date().toISOString()
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setStatus('SPEAKING');
      setTimeout(() => setStatus('IDLE'), 1200);
    } catch (error) {
      setStatus('ERROR');
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: error instanceof Error ? error.message : 'Something went wrong.',
        createdAt: new Date().toISOString()
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Voice assistant</p>
            <h2 className="mt-2 text-2xl font-semibold">Live conversation</h2>
          </div>
          <button className="rounded-full border border-white/10 px-3 py-2 text-sm text-slate-300">{status}</button>
        </div>
        <div className="mt-6 flex flex-col gap-4 rounded-3xl border border-cyan-400/20 bg-slate-950/80 p-4">
          <div className="flex min-h-[320px] flex-col gap-3 overflow-y-auto">
            {messages.map((message) => (
              <div key={message.id} className={`max-w-[85%] rounded-2xl px-4 py-3 ${message.role === 'user' ? 'ml-auto bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-100'}`}>
                {message.content}
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
            <div className="mb-3 flex items-center gap-2 text-sm text-slate-400">
              <span className={`h-2.5 w-2.5 rounded-full ${status === 'LISTENING' ? 'bg-red-400' : status === 'PROCESSING' ? 'bg-yellow-400' : status === 'SPEAKING' ? 'bg-emerald-400' : status === 'ERROR' ? 'bg-rose-400' : 'bg-cyan-400'}`} />
              {status === 'LISTENING' ? 'Listening for your voice' : status === 'PROCESSING' ? 'Thinking through your request' : status === 'SPEAKING' ? 'Speaking the reply' : status === 'ERROR' ? 'A connection issue occurred' : 'Ready to help'}
            </div>
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Voxa AI anything"
                className="flex-1 rounded-2xl border border-white/10 bg-slate-800 px-4 py-3 outline-none"
              />
              <button onClick={() => setStatus('LISTENING')} className="rounded-2xl bg-slate-800 p-3 text-cyan-300">
                <Mic size={18} />
              </button>
              <button onClick={handleSend} disabled={loading} className="rounded-2xl bg-cyan-500 p-3 text-slate-950">
                {loading ? '…' : <Send size={18} />}
              </button>
            </div>
          </div>
        </div>
      </div>
      <aside className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40">
        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-4">
          <p className="text-sm text-cyan-300">Assistant states</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>• IDLE — ready for input</li>
            <li>• LISTENING — capturing voice</li>
            <li>• PROCESSING — routing the request</li>
            <li>• SPEAKING — reading the response</li>
            <li>• ERROR — friendly recovery state</li>
          </ul>
        </div>
        <button onClick={() => setMessages(initialMessages)} className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 px-4 py-3 text-slate-300 transition hover:bg-white/10">
          <Trash2 size={16} /> Clear conversation
        </button>
        <button onClick={() => setStatus('SPEAKING')} className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 px-4 py-3 text-slate-300 transition hover:bg-white/10">
          <Square size={16} /> Stop speaking
        </button>
      </aside>
    </section>
  );
}
