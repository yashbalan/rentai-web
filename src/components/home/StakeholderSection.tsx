import ScrollReveal from '@/components/shared/ScrollReveal'
import Link from 'next/link'

const groups = [
  {
    title: 'For tenants',
    tagline: 'Walk in knowing more than the broker.',
    items: [
      'Fair value analysis on every listing — exact deviation percentage',
      'Landlord flexibility score before you inquire',
      'Autonomous negotiation over WhatsApp and email',
      'Property simulation and ecosystem scoring',
      'Intent parsed in your language, no English required',
    ],
    cta: 'Find a property →',
    href: '/for-tenants',
  },
  {
    title: 'For landlords',
    tagline: 'Every inquiry, scored before you read it.',
    items: [
      'Tenant quality score on every inquiry (financial + reliability)',
      'Conversational listing — describe your property, we do the rest',
      'Market rate calibration against current locality data',
      'Response routing and reminder automation',
      'Bias-free screening framework',
    ],
    cta: 'List a property →',
    href: '/for-landlords',
  },
  {
    title: 'For investors',
    tagline: 'Yield analysis. Not broker optimism.',
    items: [
      'Net yield after vacancy (8%), maintenance (1.5%), tax (0.8%)',
      'Capital appreciation modelled to 5-year horizon',
      'World model counterfactual: what if metro / infrastructure changes',
      'Risk score: demand × supply × trend volatility composite',
      'Locality comparison across Bangalore micro-markets',
    ],
    cta: 'Analyse a property →',
    href: '/for-investors',
  },
]

export default function StakeholderSection() {
  return (
    <section style={{ padding: '120px 24px', background: 'var(--c-paper)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <ScrollReveal>
          <div style={{
            fontFamily: 'var(--font-jetbrains)',
            fontSize: 11,
            color: 'var(--c-ink-3)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: 64,
          }}>
            — Built for
          </div>
        </ScrollReveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 0 }}>
          {groups.map((g, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div
                className="stakeholder-col"
                style={{
                  padding: '40px 32px',
                  borderRight: i < groups.length - 1 ? '1px solid var(--c-border)' : 'none',
                }}
              >
                <h3 style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: 28,
                  fontWeight: 400,
                  color: 'var(--c-ink)',
                  marginBottom: 8,
                }}>
                  {g.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-instrument)',
                  fontSize: 13,
                  color: 'var(--c-ink-3)',
                  marginBottom: 24,
                  fontStyle: 'italic',
                }}>
                  {g.tagline}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: 32 }}>
                  {g.items.map((item, j) => (
                    <li key={j} style={{
                      fontFamily: 'var(--font-instrument)',
                      fontSize: 13,
                      color: 'var(--c-ink-2)',
                      lineHeight: 1.6,
                      marginBottom: 10,
                      paddingLeft: 16,
                      position: 'relative',
                    }}>
                      <span style={{ position: 'absolute', left: 0, color: 'var(--c-teal)' }}>·</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href={g.href} className="text-link" style={{ fontSize: 13 }}>{g.cta}</Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
