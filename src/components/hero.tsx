export default function Hero() {
  return (
    <section className="border-b border-white/10">
      <div className="container mx-auto px-4 py-28 text-center">
        <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">
          AI Spend Optimization Platform
        </div>

        <h1 className="mx-auto mt-8 max-w-5xl text-5xl font-bold tracking-tight md:text-7xl">
          Reduce AI Tool Spend Without Reducing Output
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
          Audit your AI stack in under 60 seconds and
          uncover hidden overspending across ChatGPT,
          Claude, Cursor, Copilot, Gemini, and more.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button className="rounded-2xl bg-white px-8 py-4 font-semibold text-black transition hover:scale-105">
            Audit My Stack
          </button>

          <button className="rounded-2xl border border-white/10 px-8 py-4 text-white transition hover:bg-white/5">
            View Sample Audit
          </button>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-3xl font-bold">$7.2k</p>

            <p className="mt-2 text-sm text-zinc-400">
              Avg yearly savings
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-3xl font-bold">60s</p>

            <p className="mt-2 text-sm text-zinc-400">
              Average audit time
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-3xl font-bold">8+</p>

            <p className="mt-2 text-sm text-zinc-400">
              Supported AI tools
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-3xl font-bold">100%</p>

            <p className="mt-2 text-sm text-zinc-400">
              No login required
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}