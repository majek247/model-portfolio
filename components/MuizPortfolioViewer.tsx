'use client'

import { useEffect, useRef, useState } from 'react'

type Frame = { src: string; alt: string; project?: string }

export default function MuizPortfolioViewer({ grid }: { grid: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  const start = useRef<[number, number] | null>(null)
  const [frames, setFrames] = useState<Frame[]>([])
  const [index, setIndex] = useState(0)
  const frame = frames[index]
  const move = (by: number) => setIndex(i => Math.max(0, Math.min(frames.length - 1, i + by)))

  useEffect(() => {
    const dialog = ref.current
    const root = document.querySelector<HTMLElement>(
      grid === 'muiz-project-final'
        ? '#final-images'
        : '.' + grid
    )
    if (!dialog || !root) return
    const selector =
      grid === 'muiz-project-final'
        ? 'a[data-project-image]'
        : grid === 'muiz-fashion-grid'
          ? '.mf-frame'
          : '.ep-portfolio-image'
    let trigger: HTMLElement | null = null
    let overflow: string | null = null
    function restore() {
      if (overflow !== null) document.documentElement.style.overflow = overflow
      overflow = null
      trigger?.focus({ preventScroll: true })
      trigger = null
    }
    const open = (e: MouseEvent) => {
      if (!(e.target instanceof Element) || e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return
      const tile = e.target.closest<HTMLElement>(selector)
      if (!tile || !root.contains(tile)) return
      if (tile.matches('.mf-danfo') && e.target.closest('span')) return
      const items = Array.from(root.querySelectorAll<HTMLElement>(selector)).flatMap(el => {
        const img = el.querySelector('img')
        if (!img) return []
        const link = el.getAttribute('href') || ''
        const project = el.matches('.mf-danfo') ? link : undefined
        const raw = img.getAttribute('src') || img.currentSrc
        const url = new URL(raw, location.href)
        const original = url.pathname.endsWith('/_next/image') ? url.searchParams.get('url') : null
        const src = !project && /\.(png|webp|jpe?g|avif)([?#]|$)/i.test(link) ? link : original || img.currentSrc || raw
        return [{ el, src, alt: img.alt, project }]
      })
      const i = items.findIndex(item => item.el === tile)
      if (i < 0 || !dialog.showModal) return
      e.preventDefault()
      e.stopPropagation()
      trigger = tile
      setFrames(items)
      setIndex(i)
      overflow = document.documentElement.style.overflow
      document.documentElement.style.overflow = 'hidden'
      dialog.showModal()
    }
    root.addEventListener('click', open, true)
    dialog.addEventListener('close', restore)
    return () => {
      root.removeEventListener('click', open, true)
      dialog.removeEventListener('close', restore)
      if (dialog.open) dialog.close()
      restore()
    }
  }, [grid])

  return <dialog ref={ref} className="muiz-view" aria-label="Portfolio photographs"
    onClose={() => { setFrames([]); start.current = null }}
    onClick={e => { if (e.target === e.currentTarget) ref.current?.close() }}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        move(e.key === 'ArrowLeft' ? -1 : 1)
      }
    }}
    onTouchStart={e => {
      const t = e.touches[0]
      start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null
    }}
    onTouchCancel={() => { start.current = null }}
    onTouchEnd={e => {
      if (!start.current) return
      const t = e.changedTouches[0], dx = t.clientX - start.current[0], dy = t.clientY - start.current[1]
      start.current = null
      if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) move(dx < 0 ? 1 : -1)
    }}>
    <style>{`
      dialog.muiz-view { position:fixed; inset:0; margin:0; padding:0; width:100%; height:100%; height:100dvh; max-width:none; max-height:none; border:0; background:#0c0c0c; color:#fff; overflow:hidden; }
      dialog.muiz-view::backdrop { background:#0c0c0c }
      dialog.muiz-view[open] { display:grid; place-items:center; }
      dialog.muiz-view:not([open]) { display:none }
      dialog.muiz-view img { display:block; width:auto; height:auto; max-width:calc(100vw - 148px); max-height:calc(100dvh - 116px); object-fit:contain; }
      dialog.muiz-view button { position:absolute; display:grid; place-items:center; border:1px solid #ffffff4d; border-radius:50%; width:46px; height:46px; cursor:pointer; background:#101010a8; padding:0; color:white; }
      dialog.muiz-view button:hover { background:#373737 }
      dialog.muiz-view :focus-visible { outline:2px solid white; outline-offset:3px }
      .muiz-view .mv-close { top:max(12px,env(safe-area-inset-top)); right:16px }
      .muiz-view .mv-prev,.muiz-view .mv-next { top:50%; transform:translateY(-50%) }
      .muiz-view .mv-prev { left:16px }
      .muiz-view .mv-next { right:16px }
      .muiz-view .mv-count,.muiz-view .mv-project { position:absolute; font:13px/1.5 system-ui,sans-serif; letter-spacing:.08em; color:white; }
      .muiz-view .mv-count { top:26px; left:22px }
      .muiz-view .mv-project { bottom:max(20px,env(safe-area-inset-bottom)); text-decoration:underline; text-underline-offset:4px }
      @media(max-width:720px) {
        dialog.muiz-view img { max-width:100vw; max-height:calc(100dvh - 152px) }
        .muiz-view .mv-prev,.muiz-view .mv-next { top:auto; bottom:max(14px,env(safe-area-inset-bottom)); transform:none }
      }
    `}</style>
    <button type="button" className="mv-close" aria-label="Close gallery" onClick={() => ref.current?.close()}>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path d="M5 5L19 19M5 19L19 5" stroke="currentColor" strokeWidth="1.5"/></svg>
    </button>
    {frame && <>
      <img key={index} src={frame.src} alt={frame.alt} draggable={false} />
      <span className="mv-count" aria-live="polite">{index + 1} / {frames.length}</span>
      {frame.project && <a className="mv-project" href={frame.project}>View series ↗</a>}
      {([-1, 1] as const).map(by => {
        if (!frames[index + by]) return null
        return <button key={by} type="button" className={by < 0 ? 'mv-prev' : 'mv-next'}
          aria-label={by < 0 ? 'Previous photograph' : 'Next photograph'} onClick={() => { ref.current?.focus(); move(by) }}>
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d={by < 0 ? 'M15 5L8 12L15 19' : 'M9 5L16 12L9 19'} />
          </svg>
        </button>
      })}
    </>}
  </dialog>
}
