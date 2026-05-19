import { useEffect, useState } from 'react'
import { gallery } from '../data/gallery'

function MediaThumb({ item, onOpen }) {
  return (
    <button
      onClick={() => onOpen(item)}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-0 text-left transition hover:scale-[1.01]"
      aria-label={`Open ${item.title}`}
    >
      {item.type === 'image' ? (
        <img src={item.src} alt={item.title} className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
      ) : (
        <div className="flex h-44 w-full items-center justify-center bg-black/60">
          <div className="flex items-center gap-3">
            <svg className="h-10 w-10 text-cyan-300" viewBox="0 0 24 24" fill="none"><path d="M5 3v18l15-9L5 3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <div className="text-left">
              <div className="text-sm font-semibold text-white">{item.title}</div>
              <div className="text-xs text-slate-300">Video</div>
            </div>
          </div>
        </div>
      )}
      <div className="p-4">
        <div className="text-sm font-semibold text-white">{item.title}</div>
        <div className="mt-1 text-xs text-slate-300">{item.caption}</div>
      </div>
    </button>
  )
}

export default function ProjectGallery() {
  const [openItem, setOpenItem] = useState(null)

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setOpenItem(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section id="gallery" data-reveal className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 reveal-up">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">Project Gallery</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">Media Gallery</h2>
          <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">Images and demo videos from course projects.</p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <MediaThumb key={item.id} item={item} onOpen={setOpenItem} />
          ))}
        </div>
      </div>

      {openItem ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="relative max-h-[90vh] max-w-[90vw]">
            <button onClick={() => setOpenItem(null)} className="absolute right-2 top-2 z-10 rounded-full bg-white/5 p-2 text-white">✕</button>
            {openItem.type === 'image' ? (
              <img src={openItem.src} alt={openItem.title} className="max-h-[90vh] w-auto max-w-[90vw] rounded-lg" />
            ) : (
              <video src={openItem.src} controls autoPlay className="max-h-[90vh] w-auto max-w-[90vw] rounded-lg" />
            )}
            <div className="mt-3 text-center text-sm text-slate-300">{openItem.title} — {openItem.caption}</div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
