'use client'
import { motion } from 'framer-motion'
import ScrollReveal from '@/components/shared/ScrollReveal'

export default function MarketSection() {
  return (
    <section style={{ padding: '120px 24px', background: 'var(--c-blush)', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-cormorant)',
        fontSize: 'clamp(120px, 22vw, 240px)',
        fontWeight: 300, color: 'rgba(137,168,178,0.12)',
        userSelect: 'none', pointerEvents: 'none',
        whiteSpace: 'nowrap', lineHeight: 1,
      }}>
        $650B
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
        <ScrollReveal>
          <h2 style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: 400, color: 'var(--c-ink)',
            lineHeight: 1.05, letterSpacing: '-0.03em',
            marginBottom: 64, maxWidth: 600,
          }}>
            India&apos;s property market.<br />
            Almost entirely offline.<br />
            Almost entirely broken.
          </h2>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}>
          <ScrollReveal delay={0.1}>
            <div>
              <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                The problem no one has named
              </div>
              <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-2)', lineHeight: 1.8 }}>
                The market does not fail because of missing listings. It fails because of invisible behaviour — bias,
                inherited belief, manufactured urgency. At $650 billion annually, this is the largest inefficiently priced asset class in the world.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                Why now
              </div>
              <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-2)', lineHeight: 1.8 }}>
                Cross-lingual transformer architectures now achieve production-grade Indic speech understanding.
                RSSM-class world models make property market simulation tractable.
                Inverse RL on behavioural trajectories reaches deployment reliability.
                The infrastructure finally matches the ambition.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.3}>
          <div style={{ marginTop: 64, paddingTop: 32, borderTop: '1px solid rgba(26,45,51,0.1)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {['Launching Bangalore · November 2026'].map(t => (
              <span key={t} style={{
                fontFamily: 'var(--font-jetbrains)', fontSize: 11,
                color: 'var(--c-ink-3)', background: 'rgba(241,240,232,0.8)',
                border: '1px solid rgba(26,45,51,0.1)', padding: '6px 14px',
              }}>{t}</span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
