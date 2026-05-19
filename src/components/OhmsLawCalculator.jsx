import { useMemo, useState } from 'react'

const empty = { voltage: '', current: '', resistance: '' }

function formatResult(value) {
  if (!Number.isFinite(value)) return '—'
  return Number.isInteger(value) ? String(value) : value.toFixed(4).replace(/\.0+$/, '')
}

export default function OhmsLawCalculator() {
  const [inputs, setInputs] = useState(empty)
  const [message, setMessage] = useState('Enter any two values and leave the third blank to solve Ohm’s Law.')

  const result = useMemo(() => {
    const v = inputs.voltage === '' ? null : Number(inputs.voltage)
    const i = inputs.current === '' ? null : Number(inputs.current)
    const r = inputs.resistance === '' ? null : Number(inputs.resistance)

    const missing = [v, i, r].filter((value) => value === null).length

    if ([v, i, r].some((value) => value !== null && (!Number.isFinite(value) || value < 0))) {
      return { value: null, label: null, status: 'Please use non-negative numeric values only.' }
    }

    if (missing !== 1) {
      return { value: null, label: null, status: 'Leave exactly one field blank so the calculator can solve for it.' }
    }

    if (v === null && i !== null && r !== null) return { value: i * r, label: 'V', status: 'Voltage solved.' }
    if (i === null && v !== null && r !== null) return { value: v / r, label: 'I', status: 'Current solved.' }
    if (r === null && v !== null && i !== null) return { value: v / i, label: 'R', status: 'Resistance solved.' }

    return { value: null, label: null, status: 'Provide two valid values and leave one blank.' }
  }, [inputs])

  const onChange = (field) => (event) => {
    setInputs((current) => ({ ...current, [field]: event.target.value }))
  }

  const solve = () => {
    setMessage(result.status)
  }

  const reset = () => {
    setInputs(empty)
    setMessage('Enter any two values and leave the third blank to solve Ohm’s Law.')
  }

  return (
    <section data-reveal className="border-b border-white/5 px-4 py-20 sm:px-6 lg:px-8 reveal-up">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <span className="inline-flex rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
            Interactive Tool
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">Ohm’s Law Calculator</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Solve for voltage, current, or resistance with a simple circuit relationship: V = I × R.
          </p>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 shadow-glow backdrop-blur-sm">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ['Voltage (V)', 'voltage'],
              ['Current (I)', 'current'],
              ['Resistance (R)', 'resistance'],
            ].map(([label, field], index) => (
              <label key={field} className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">{label}</span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={inputs[field]}
                  onChange={onChange(field)}
                  placeholder="Leave blank"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition duration-200 placeholder:text-slate-500 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20 focus:-translate-y-0.5"
                  style={{ transitionDelay: `${index * 40}ms` }}
                />
              </label>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={solve}
              className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-300 active:translate-y-0 active:scale-[0.98]"
            >
              Compute
            </button>
            <button
              type="button"
              onClick={reset}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-cyan-400/10 active:translate-y-0 active:scale-[0.98]"
            >
              Reset
            </button>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <span className={`h-2.5 w-2.5 rounded-full ${result.label ? 'bg-emerald-300 shadow-[0_0_0_6px_rgba(16,185,129,0.08)]' : 'bg-cyan-300 shadow-[0_0_0_6px_rgba(34,211,238,0.08)]'} pulse-node`} />
              <span>{message}</span>
            </div>
            <div className="mt-3 flex items-end gap-3">
              <span className={`font-display text-4xl font-bold text-cyan-300 ${result.label ? 'result-pop' : ''}`}>{result.label ? `${formatResult(result.value)} ${result.label}` : '—'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}