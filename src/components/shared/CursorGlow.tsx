'use client'
import { useEffect, useRef } from 'react'

/* Custom cursor: small dot + trailing ring. Desktop only. */
export default function CursorGlow() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const barRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    const bar  = barRef.current
    if (!dot || !ring || !bar) return

    let rx = 0, ry = 0   // ring position (lagged)
    let dx = 0, dy = 0   // cursor position

    const onMove = (e: MouseEvent) => {
      dx = e.clientX; dy = e.clientY
      dot.style.left  = `${dx}px`
      dot.style.top   = `${dy}px`
    }

    let raf: number
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t
    const tick = () => {
      rx = lerp(rx, dx, 0.12)
      ry = lerp(ry, dy, 0.12)
      ring.style.left = `${rx}px`
      ring.style.top  = `${ry}px`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const onScroll = () => {
      const total  = document.documentElement.scrollHeight - window.innerHeight
      const pct    = total > 0 ? (window.scrollY / total) * 100 : 0
      bar.style.width = `${pct}%`
    }

    const onEnter = () => { ring.style.opacity = '1'; dot.style.opacity = '0.7' }
    const onLeave = () => { ring.style.opacity = '0'; dot.style.opacity = '0' }

    document.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseenter', onEnter)
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      {/* Scroll progress bar */}
      <div ref={barRef} style={{
        position: 'fixed', top: 0, left: 0, height: 2, zIndex: 9999,
        background: 'var(--c-teal)', width: '0%',
        transition: 'width 0.05s linear', pointerEvents: 'none',
      }} />
      {/* Cursor dot */}
      <div ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} />
      {/* Cursor ring */}
      <div ref={ringRef} className="cursor-ring" style={{ opacity: 0 }} />

      <style>{`
        @media (max-width: 768px) {
          .cursor-dot, .cursor-ring { display: none; }
        }
      `}</style>
    </>
  )
}
