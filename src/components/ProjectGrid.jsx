import { projects } from '../data/curriculum'

export default function ProjectGrid() {
  return (
    <section id="projects" data-reveal className="scroll-mt-28 border-b border-white/5 px-4 py-20 sm:px-6 lg:px-8 reveal-up">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">
            Signature Projects
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">Major Course Builds</h2>
          <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
            Each project reinforces a core DE idea and shows how logic, timing, and control come together in a real deliverable.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.title}
              data-reveal
              className="group rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6 shadow-glow reveal-up transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-900/90"
              style={{ transitionDelay: `${120 + index * 90}ms` }}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
                  {project.unit}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 transition group-hover:scale-125" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">{project.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">{project.objective}</p>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                <span className="font-semibold text-cyan-200">Software / Hardware:</span> {project.tools}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}