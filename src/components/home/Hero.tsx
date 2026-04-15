'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import AnimatedCounter from '@/components/shared/AnimatedCounter'

const headline = ["India's", '$650B', 'property', 'market', 'runs', 'on', 'behaviour.', 'Not', 'data.']

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const handler = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      setMouse({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height })
    }
    el.addEventListener('mousemove', handler)
    return () => el.removeEventListener('mousemove', handler)
  }, [])

  const gx = `${mouse.x * 100}%`
  const gy = `${mouse.y * 100}%`

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '65vh',
        background: 'var(--c-paper)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        paddingTop: 112, paddingBottom: 0,
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Mouse-follow radial glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
          background: `radial-gradient(600px circle at ${gx} ${gy}, rgba(137,168,178,0.08) 0%, transparent 70%)`,
          transition: 'background 0.1s ease',
        }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', width: '100%', position: 'relative', zIndex: 1 }}>

        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            marginBottom: 36, padding: '6px 14px',
            border: '1px solid rgba(137,168,178,0.4)',
            background: 'rgba(137,168,178,0.06)',
          }}
        >
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: 'var(--c-teal)', display: 'block',
            boxShadow: '0 0 0 3px rgba(137,168,178,0.25)',
            animation: 'heroStatusPulse 2.5s ease-in-out infinite',
          }} />
          <span style={{
            fontFamily: 'var(--font-jetbrains)', fontSize: 10,
            color: 'var(--c-ink-3)', letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            Property Intelligence Agent · Bangalore Launch Nov 2026
          </span>
        </motion.div>

        {/* Headline */}
        <h1 style={{
          fontFamily: 'var(--font-cormorant)',
          fontSize: 'clamp(52px, 7.5vw, 92px)',
          fontWeight: 400, lineHeight: 0.95, letterSpacing: '-0.04em',
          color: 'var(--c-ink)', marginBottom: 32, maxWidth: 820,
        }}>
          {headline.map((word, i) => (
            <motion.span key={i}
              initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.55, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'inline-block', marginRight: '0.2em',
                fontStyle: word === 'behaviour.' ? 'italic' : 'normal',
                color: word === 'behaviour.' ? 'var(--c-teal)' : 'inherit',
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.72 }}
          style={{
            fontFamily: 'var(--font-instrument)', fontSize: 18,
            color: 'var(--c-ink-2)', lineHeight: 1.65, maxWidth: 540, marginBottom: 40,
          }}
        >
          RentAI parses property intent across 10 Indian languages,
          simulates market dynamics using a generative world model,
          and predicts how your counterpart will negotiate
          before you enter the room.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.85 }}
          style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 72 }}
        >
          <Link href="/waitlist" className="hero-cta-primary">
            Join the Waitlist →
          </Link>
          <a href="#architecture" className="hero-cta-ghost">
            See the architecture ↓
          </a>
        </motion.div>

        {/* Metrics strip */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          style={{ borderTop: '1px solid rgba(26,45,51,0.1)', display: 'flex', gap: 0 }}
        >
          {[
            { display: '$650B', label: 'Total addressable market (USD)', counter: false },
            { display: '10', label: 'Indian languages supported', counter: true, to: 10 },
            { display: '3', label: 'Core intelligence layers', counter: true, to: 3 },
          ].map((m, i) => (
            <div key={i} style={{
              flex: 1, padding: '24px 0',
              borderRight: i < 2 ? '1px solid rgba(26,45,51,0.1)' : 'none',
              paddingLeft: i > 0 ? 32 : 0,
            }}>
              <div style={{
                fontFamily: 'var(--font-cormorant)', fontSize: 28,
                color: 'var(--c-ink)', fontWeight: 400,
                letterSpacing: '-0.02em', marginBottom: 4,
              }}>
                {m.counter
                  ? <AnimatedCounter to={m.to!} duration={1.6} />
                  : m.display
                }
              </div>
              <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 12, color: 'var(--c-ink-3)' }}>
                {m.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes heroStatusPulse {
          0%, 100% { box-shadow: 0 0 0 3px rgba(137,168,178,0.25); }
          50% { box-shadow: 0 0 0 6px rgba(137,168,178,0.08); }
        }
        .hero-cta-primary {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 13px 28px; background: var(--c-ink);
          color: var(--c-paper); text-decoration: none;
          font-family: var(--font-instrument); font-size: 14px; font-weight: 500;
          letter-spacing: -0.01em; transition: background 150ms ease, transform 150ms ease;
        }
        .hero-cta-primary:hover { background: var(--c-teal); transform: translateY(-2px); }
        .hero-cta-ghost {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 13px 28px; background: transparent;
          color: var(--c-ink); text-decoration: none;
          font-family: var(--font-instrument); font-size: 14px; font-weight: 400;
          border: 1px solid rgba(26,45,51,0.2); letter-spacing: -0.01em;
          transition: border-color 150ms ease, color 150ms ease;
        }
        .hero-cta-ghost:hover { border-color: var(--c-teal); color: var(--c-teal); }
      `}</style>
    </section>
  )
}
