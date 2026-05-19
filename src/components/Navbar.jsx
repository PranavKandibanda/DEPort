import { useEffect, useState } from 'react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Unit 1', href: '#unit-1' },
  { label: 'Unit 2', href: '#unit-2' },
  { label: 'Unit 3', href: '#unit-3' },
  { label: 'Unit 4', href: '#unit-4' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resources', href: '#resources' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-400/10 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="group flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-bold text-cyan-300 shadow-glow transition duration-300 group-hover:-translate-y-0.5">
            DE
          </span>
          <div>
            <div className="font-display text-sm uppercase tracking-[0.28em] text-cyan-200/80">PLTW</div>
            <div className="text-sm text-slate-300">Digital Electronics</div>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative rounded-full px-4 py-2 text-sm text-slate-300 transition duration-200 hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              {link.label}
              <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-cyan-300/80 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <button
          className="inline-flex items-center rounded-full border border-cyan-400/20 bg-slate-900/80 px-4 py-2 text-sm text-cyan-100 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-cyan-400/10 active:translate-y-0 active:scale-[0.98] md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          Menu
        </button>
      </div>

      {open ? (
        <div className="border-t border-cyan-400/10 bg-slate-950/95 px-4 pb-4 md:hidden">
          <div className="mx-auto grid max-w-7xl gap-2 pt-3 sm:px-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-cyan-400/10 active:translate-y-0 active:scale-[0.99]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}