export default function UnitSection({ unit }) {
  return (
    <section id={unit.id} data-reveal className="scroll-mt-28 border-b border-white/5 px-4 py-20 sm:px-6 lg:px-8 reveal-up">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200 shadow-[0_0_0_1px_rgba(34,211,238,0.06)]">
            {unit.tag}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">{unit.title}</h2>
          <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">{unit.summary}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {unit.topics.map((topic, index) => (
            <article
              key={topic}
              data-reveal
              className="topic-card rounded-3xl border border-white/10 bg-white/5 p-5 reveal-up transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/10"
              style={{ transitionDelay: `${90 + index * 45}ms` }}
            >
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_0_6px_rgba(34,211,238,0.08)]" />
                <div>
                  <h3 className="text-base font-semibold text-white">{topic}</h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}