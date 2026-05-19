export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-cyan-400/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.16),_transparent_35%),radial-gradient(circle_at_left,_rgba(16,185,129,0.14),_transparent_28%)]" />
      <div className="digital-grid absolute inset-0 opacity-60" />
      <div className="absolute left-[8%] top-[18%] h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.85)] pulse-node" />
      <div className="absolute right-[15%] top-[28%] h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_28px_rgba(16,185,129,0.75)] pulse-node" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <span data-reveal className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200 reveal-up">
            Academic Blueprint Portfolio
          </span>
          <h1 data-reveal className="mt-6 max-w-4xl font-display text-4xl font-bold tracking-tight text-white reveal-up sm:text-5xl lg:text-7xl">
            PLTW Digital Electronics (DE) Portfolio
          </h1>
          <p data-reveal className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 reveal-up sm:text-xl" style={{ transitionDelay: '90ms' }}>
            A Comprehensive Guide to Circuit Design, Combinational Logic, Sequential Logic, and Microcontrollers.
          </p>
          <div data-reveal className="mt-10 flex flex-col gap-4 reveal-up sm:flex-row" style={{ transitionDelay: '150ms' }}>
            <a
              href="#unit-1"
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-300 active:translate-y-0 active:scale-[0.98]"
            >
              Explore Curriculum
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full border border-cyan-400/20 bg-white/5 px-6 py-3 text-sm font-semibold text-cyan-100 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-cyan-400/10 active:translate-y-0 active:scale-[0.98]"
            >
              View Projects
            </a>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {[
            ['4 Units', 'Foundations through embedded control'],
            ['4 Projects', 'Course milestones and design builds'],
            ['1 Calculator', 'Interactive Ohm’s Law solver'],
            ['100% Responsive', 'Designed for mobile and desktop'],
          ].map(([value, label], index) => (
            <div
              key={value}
              data-reveal
              className="float-card rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-glow backdrop-blur-sm reveal-up"
              style={{ transitionDelay: `${120 + index * 90}ms` }}
            >
              <div className="text-3xl font-bold text-cyan-300">{value}</div>
              <div className="mt-2 text-sm leading-6 text-slate-300">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}