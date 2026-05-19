import { resources } from '../data/curriculum'

export default function Resources() {
  return (
    <section id="resources" data-reveal className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 reveal-up">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">
            Resources
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">Helpful Study References</h2>
          <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
            A compact set of references for labs, review, and project documentation throughout the DE curriculum.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {resources.map((resource, index) => (
            <div
              key={resource}
              data-reveal
              className="rounded-3xl border border-white/10 bg-white/5 p-5 text-slate-200 reveal-up transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/10"
              style={{ transitionDelay: `${80 + index * 60}ms` }}
            >
              {resource}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}