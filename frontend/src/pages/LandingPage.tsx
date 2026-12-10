import { ArrowRight, Mic, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
          <Sparkles size={16} />
          Secure, voice-first AI assistant for modern teams and builders
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Build conversations that feel natural, intelligent, and production-ready.
          </h1>
          <p className="max-w-2xl text-lg text-slate-300">
            Voxa AI brings together speech recognition, text-to-speech, secure AI reasoning, and modular tool calling in a modern full-stack experience.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/assistant" className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400">
            Open the assistant <ArrowRight size={18} />
          </Link>
          <Link to="/signup" className="rounded-full border border-white/20 px-5 py-3 font-medium text-slate-200 transition hover:bg-white/10">
            Create account
          </Link>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-cyan-300" /> Secure by design</div>
          <div className="flex items-center gap-2"><Mic size={16} className="text-cyan-300" /> Voice + text support</div>
        </div>
      </div>
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-950/40">
        <div className="flex items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/10 p-10">
          <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_80px_rgba(34,211,238,0.35)]">
            <Mic size={64} className="text-slate-950" />
          </div>
        </div>
      </div>
    </section>
  );
}
