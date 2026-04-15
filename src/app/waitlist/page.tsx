import type { Metadata } from 'next'
import WaitlistForm from '@/components/shared/WaitlistForm'

export const metadata: Metadata = {
  title: 'Early Access — RentAI',
  description: 'Join the RentAI waitlist. Bangalore launch November 2026.',
}

export default function WaitlistPage() {
  return (
    <div style={{
      background: 'var(--c-ink)', minHeight: '100vh',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '96px 24px',
    }}>
      <div style={{ maxWidth: 560, margin: '0 auto', width: '100%' }}>
        <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 32 }}>
          — Early Access
        </div>
        <h1 style={{
          fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(48px, 7vw, 72px)',
          fontWeight: 400, color: 'var(--c-paper)', letterSpacing: '-0.04em',
          lineHeight: 0.95, marginBottom: 24,
        }}>
          RentAI is coming<br />to Bangalore.
        </h1>
        <p style={{
          fontFamily: 'var(--font-instrument)', fontSize: 16,
          color: 'var(--c-steel)', lineHeight: 1.65, marginBottom: 48,
        }}>
          Voice-first. Behaviourally intelligent.<br />
          Commercial launch: November 2026.<br />
          Launching to a small group first.
        </p>

        <WaitlistForm source="waitlist-page" />

        <div style={{ marginTop: 56, paddingTop: 40, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {[
            'Yash Balan · IIT Madras',
            'Launching Bangalore · November 2026',
          ].map(t => (
            <div key={t} style={{
              fontFamily: 'var(--font-jetbrains)', fontSize: 11,
              color: 'rgba(179,200,207,0.4)', marginBottom: 10,
              letterSpacing: '0.03em',
            }}>{t}</div>
          ))}
        </div>
      </div>
    </div>
  )
}
