import ScrollReveal from '@/components/shared/ScrollReveal'
import SectionLabel from '@/components/shared/SectionLabel'
import SystemArchDiagram from '@/components/diagrams/SystemArchDiagram'

const outputs = [
  {
    title: 'Speech layer output',
    text: 'Structured intent with city, locality, budget, move-in window, and amenity constraints preserved before translation loss.',
  },
  {
    title: 'World model output',
    text: 'Latent market state, fair value range, demand pressure, and counterfactual yield shifts for the property and micro-market.',
  },
  {
    title: 'Behavioural output',
    text: 'Flexibility score, likely objections, timing sensitivity, and a negotiation strategy grounded in observed participant trajectories.',
  },
]

export default function ArchitectureSection() {
  return (
    <section id="architecture" style={{ padding: '120px 24px', background: 'var(--c-white)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel>System Architecture</SectionLabel>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 48,
            alignItems: 'start',
            marginBottom: 48,
          }}
        >
          <ScrollReveal>
            <h2
              style={{
                fontFamily: 'var(--font-cormorant)',
                fontSize: 'clamp(34px, 4.2vw, 56px)',
                fontWeight: 400,
                color: 'var(--c-ink)',
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                maxWidth: 560,
              }}
            >
              Three systems.
              <br />
              One complete loop.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-2)', lineHeight: 1.8 }}>
                The voice layer parses intent before nuance is flattened. The world model turns that intent into a
                locality-level market state. The behavioural model then simulates how the counterpart is likely to
                respond inside that state.
              </p>
              <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-2)', lineHeight: 1.8 }}>
                Each layer emits structured output consumed by the next. Nothing is approximate. Nothing is decorative.
              </p>
              <div
                style={{
                  borderLeft: '2px solid var(--c-border)',
                  paddingLeft: 14,
                  fontFamily: 'var(--font-jetbrains)',
                  fontSize: 11,
                  lineHeight: 1.8,
                  color: 'var(--c-ink-3)',
                }}
              >
                Speech-to-intent → market simulation → behavioural prediction → recommendation + autonomous negotiation
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.12}>
          <SystemArchDiagram />
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 18,
            marginTop: 28,
          }}
        >
          {outputs.map((item, index) => (
            <ScrollReveal key={item.title} delay={0.14 + index * 0.06}>
              <div
                style={{
                  padding: '20px 22px',
                  border: '1px solid var(--c-border)',
                  borderRadius: 14,
                  background: 'var(--c-paper)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-jetbrains)',
                    fontSize: 11,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--c-ink-3)',
                    marginBottom: 12,
                  }}
                >
                  {item.title}
                </div>
                <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 13, color: 'var(--c-ink-2)', lineHeight: 1.7 }}>
                  {item.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
