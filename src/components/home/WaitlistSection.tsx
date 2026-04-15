import ScrollReveal from '@/components/shared/ScrollReveal'
import WaitlistForm from '@/components/shared/WaitlistForm'

export default function WaitlistSection() {
  return (
    <section style={{ padding: '120px 24px', background: 'var(--c-ink)' }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <ScrollReveal>
          <h2 style={{
            fontFamily: 'var(--font-cormorant)',
            fontStyle: 'italic',
            fontSize: 'clamp(40px, 6vw, 56px)',
            fontWeight: 400,
            color: 'var(--c-paper)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            marginBottom: 16,
          }}>
            Be among the first.
          </h2>
          <p style={{
            fontFamily: 'var(--font-instrument)',
            fontSize: 16,
            color: 'var(--c-steel)',
            lineHeight: 1.6,
            marginBottom: 48,
          }}>
            Commercial launch: Bangalore, November 2026.<br />
            Early users get priority onboarding and direct access to the founding team.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <WaitlistForm source="home" />
        </ScrollReveal>

        <ScrollReveal delay={0.25}>
          <div style={{
            marginTop: 48,
            paddingTop: 32,
            borderTop: '1px solid rgba(255,255,255,0.08)',
            fontFamily: 'var(--font-jetbrains)',
            fontSize: 11,
            color: 'var(--c-steel)',
            letterSpacing: '0.04em',
          }}>
            Building at T-Hub · Hyderabad, India
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
