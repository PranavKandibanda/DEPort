import { useEffect, useState } from 'react'
import FAQItem from './FAQItem'
import { sampleReflections, adviceBullets, faqs } from '../data/studentContent'

const STORAGE_KEY = 'pltw_reflections'

export default function StudentReflections() {
  const [reflections, setReflections] = useState([])
  const [text, setText] = useState('')
  const [instructorView, setInstructorView] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setReflections(JSON.parse(raw))
    } catch (e) {
      // ignore
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reflections))
    } catch (e) {
      // ignore
    }
  }, [reflections])

  const addReflection = () => {
    if (!text.trim()) return
    const item = { id: Date.now(), text: text.trim() }
    setReflections((r) => [item, ...r])
    setText('')
  }

  const removeReflection = (id) => setReflections((r) => r.filter((x) => x.id !== id))

  return (
    <section id="reflections" data-reveal className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 reveal-up">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Student Reflections & FAQ</h2>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" checked={instructorView} onChange={(e) => setInstructorView(e.target.checked)} />
                Instructor view
              </label>
            </div>
          </div>
          <p className="mt-3 text-base leading-7 text-slate-300">Quick reflections, advice, and a short FAQ to help future students succeed.</p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/6 bg-slate-900/70 p-6">
            <h3 className="text-lg font-semibold text-white">How I could have done better</h3>
            <p className="mt-2 text-sm text-slate-300">Short prompts and sample answers to reflect on learning and lab workflow.</p>

            <div className="mt-4 flex gap-3">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a short reflection..."
                className="h-28 w-full resize-none rounded-xl border border-white/6 bg-slate-950/70 p-3 text-sm text-slate-100 outline-none placeholder:text-slate-500"
              />
            </div>
            <div className="mt-3 flex items-center gap-3">
              <button onClick={addReflection} className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Add Reflection</button>
              <button onClick={() => setText('')} className="rounded-full border border-white/6 px-4 py-2 text-sm text-slate-200">Clear</button>
            </div>

            <div className="mt-6 space-y-3">
              {reflections.length === 0 ? (
                sampleReflections.map((s, i) => (
                  <div key={i} className="rounded-lg border border-white/6 bg-white/3 p-3 text-sm text-slate-100">{s}</div>
                ))
              ) : (
                reflections.map((r) => (
                  <div key={r.id} className="group relative rounded-lg border border-white/6 bg-white/3 p-3 text-sm text-slate-100">
                    {r.text}
                    <button
                      onClick={() => removeReflection(r.id)}
                      className="absolute right-3 top-3 hidden rounded px-2 py-1 text-xs text-red-300 group-hover:block"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-white/6 bg-slate-900/70 p-6">
              <h3 className="text-lg font-semibold text-white">Advice for Students</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {adviceBullets.map((a, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 h-2 w-2 rounded-full bg-emerald-300" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
              {instructorView ? (
                <div className="mt-4 rounded border border-amber-400/10 px-4 py-3 text-sm text-amber-200">Instructor notes: focus on modular testing and explicit test vectors.</div>
              ) : null}
            </div>

            <div className="rounded-2xl border border-white/6 bg-slate-900/70 p-1">
              <div className="divide-y divide-white/6">
                {faqs.map((faq, i) => (
                  <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
