import { useEffect, useRef, useState } from 'react'

export default function FAQItem({ q, a, index = 0 }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    if (!contentRef.current) return
    if (open) {
      contentRef.current.style.maxHeight = `${contentRef.current.scrollHeight}px`
    } else {
      contentRef.current.style.maxHeight = '0px'
    }
  }, [open])

  return (
    <div className="border-t border-white/6">
      <button
        ref={ref}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-slate-100 transition hover:bg-white/2"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setOpen((v) => !v)
          }
        }}
      >
        <span className="font-medium">{q}</span>
        <svg
          className={`h-5 w-5 text-cyan-300 transition-transform duration-300 ${open ? 'rotate-180' : 'rotate-0'}`}
          viewBox="0 0 20 20"
          fill="none"
        >
          <path d="M5 8.5l5 5 5-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        ref={contentRef}
        className="overflow-hidden px-4 text-slate-300"
        style={{ maxHeight: 0, transition: 'max-height 320ms ease, opacity 240ms ease' }}
      >
        <div className="py-3">{a}</div>
      </div>
    </div>
  )
}
