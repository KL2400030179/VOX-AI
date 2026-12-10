export default function LoginPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Sign in</p>
        <h2 className="mt-2 text-3xl font-semibold">Welcome back</h2>
      </div>
      <form className="space-y-4">
        <label className="block text-sm text-slate-300">
          Email
          <input className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-800 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="you@example.com" />
        </label>
        <label className="block text-sm text-slate-300">
          Password
          <input type="password" className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-800 px-4 py-3 text-slate-100 outline-none ring-0" placeholder="••••••••" />
        </label>
        <button className="w-full rounded-2xl bg-cyan-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-400">Login</button>
      </form>
    </div>
  );
}
