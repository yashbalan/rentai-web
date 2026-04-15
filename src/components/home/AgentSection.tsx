import ScrollReveal from '@/components/shared/ScrollReveal'
import SectionLabel from '@/components/shared/SectionLabel'
import AgentFlowDiagram from '@/components/diagrams/AgentFlowDiagram'

const timeline = [
  ['t=0ms', 'Query received, intent parsed'],
  ['t=140ms', 'World model completes market-state simulation'],
  ['t=380ms', 'Four landlord-specific negotiation agents instantiated'],
  ['t=1.1s', 'Best offer strategy selected before first outreach'],
]

export default function AgentSection() {
  return (
    <section style={{ padding: '120px 24px', background: 'var(--c-white)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <SectionLabel>Negotiation System</SectionLabel>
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
                }}
              >
                Four agents.
                <br />
                One outcome.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-2)', lineHeight: 1.8 }}>
                  When a search begins, RentAI deploys parallel agents, one per viable landlord profile. Each agent runs
                  a negotiation simulation against its assigned behavioural surface with access to the same world-model
                  market state and the user&apos;s preference vector.
                </p>
                <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-2)', lineHeight: 1.8 }}>
                  The orchestrator reads all completed trajectories and selects the offer path with the strongest expected
                  outcome. This happens before any message is sent.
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
                  Memory architecture: episodic + semantic + working memory inspired by mem_base-style shared context
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.12}>
            <AgentFlowDiagram />
          </ScrollReveal>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 16,
            marginTop: 26,
          }}
        >
          {timeline.map(([time, text], index) => (
            <ScrollReveal key={time} delay={0.16 + index * 0.04}>
              <div
                style={{
                  padding: '16px 18px',
                  borderTop: '1px solid var(--c-border)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-jetbrains)',
                    fontSize: 11,
                    color: 'var(--c-teal)',
                    marginBottom: 8,
                  }}
                >
                  {time}
                </div>
                <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 13, color: 'var(--c-ink-2)', lineHeight: 1.7 }}>
                  {text}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
