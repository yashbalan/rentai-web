import ScrollReveal from '@/components/shared/ScrollReveal'
import SectionLabel from '@/components/shared/SectionLabel'
import PropertySimulationGraphic from '@/components/diagrams/PropertySimulationGraphic'

export default function SimulationSection() {
  return (
    <section style={{ padding: '120px 24px', background: 'var(--c-paper)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel>Property Intelligence</SectionLabel>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 56,
            alignItems: 'start',
          }}
        >
          <div>
            <ScrollReveal>
              <h2
                style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: 'clamp(34px, 4vw, 52px)',
                  fontWeight: 400,
                  color: 'var(--c-ink)',
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  marginBottom: 22,
                  maxWidth: 520,
                }}
              >
                See the property
                <br />
                before you visit it.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-2)', lineHeight: 1.8 }}>
                  RentAI generates a structural profile of each property from registered layout signals, orientation,
                  building classification, and unit geometry. What the listing omits, the model reconstructs.
                </p>
                <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-2)', lineHeight: 1.8 }}>
                  The ecosystem model renders a 500-metre radius around the unit: transit access, employer density,
                  amenity concentration, and infrastructure pipeline. That context is fused into the same market state
                  the world model uses for yield and demand projections.
                </p>
                <div
                  style={{
                    borderLeft: '2px solid var(--c-border)',
                    paddingLeft: 14,
                    fontFamily: 'var(--font-jetbrains)',
                    fontSize: 11,
                    color: 'var(--c-ink-3)',
                    lineHeight: 1.8,
                  }}
                >
                  3D parametric representation · 500m ecosystem model · 12-36 month counterfactual horizon
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.12}>
            <PropertySimulationGraphic />
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.18}>
          <div
            style={{
              marginTop: 28,
              padding: '26px 28px',
              borderRadius: 16,
              background: 'var(--c-ink)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-jetbrains)',
                fontSize: 11,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--c-steel)',
                marginBottom: 10,
              }}
            >
              Data Advantage
            </div>
            <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-paper)', lineHeight: 1.8, maxWidth: 760 }}>
              Every search deepens the model. Each property opened, each landlord profiled, and each negotiation outcome
              logged improves the next market-state estimate. This dataset compounds through usage. It cannot be
              replicated from a standing start.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
