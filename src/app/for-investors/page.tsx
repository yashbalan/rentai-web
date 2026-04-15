import type { Metadata } from 'next'
import ScrollReveal from '@/components/shared/ScrollReveal'
import WaitlistForm from '@/components/shared/WaitlistForm'
import YieldCalculator from '@/components/shared/YieldCalculator'
import MicroMarketsTable from '@/components/shared/MicroMarketsTable'

export const metadata: Metadata = {
  title: 'For Investors — RentAI',
  description: 'Yield analysis. Not broker optimism. Net yield modelling, capital appreciation forecasts, and micro-market risk scoring.',
}

const capabilities = [
  {
    num: '01',
    title: 'Net yield after reality',
    body: 'Most yield calculations use gross rent. RentAI models net yield after vacancy (8% standard assumption), maintenance provisions (1.5%), property tax (0.8%), and agent fee amortisation. The number you see is the number you receive.',
  },
  {
    num: '02',
    title: 'Capital appreciation to 5 years',
    body: 'The world model generates probabilistic capital appreciation estimates at 1, 3, and 5-year horizons — grounded in transaction velocity, demand scoring, infrastructure development signals, and historical micro-market patterns.',
  },
  {
    num: '03',
    title: 'Counterfactual scenario analysis',
    body: 'Query what happens to your projected yield if a metro line opens nearby, if a new tech park is announced, or if current demand trends continue. The world model answers in latent space — no broker speculation.',
  },
  {
    num: '04',
    title: 'Risk scoring per property',
    body: 'Each property receives a composite risk score: demand stability × supply trend × price volatility × liquidity profile. Properties in the same building can have materially different risk scores based on floor, configuration, and current market absorption rate.',
  },
  {
    num: '05',
    title: 'Locality comparison',
    body: "Compare net yield, appreciation trajectory, and risk score across Bangalore's micro-markets — Koramangala, Indiranagar, Whitefield, Sarjapur, HSR Layout — on a single view, updated from live transaction data.",
  },
]

export default function ForInvestorsPage() {
  return (
    <div style={{ background: 'var(--c-paper)', minHeight: '100vh' }}>

      {/* Dark hero */}
      <div style={{ background: 'var(--c-ink)', padding: '140px 24px 96px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{
            fontFamily: 'var(--font-jetbrains)', fontSize: 10,
            color: 'rgba(137,168,178,0.7)', textTransform: 'uppercase',
            letterSpacing: '0.1em', marginBottom: 24,
          }}>
            — For Investors
          </div>
          <h1 style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(44px, 6.5vw, 80px)',
            fontWeight: 400, color: 'var(--c-paper)',
            letterSpacing: '-0.04em', lineHeight: 0.95,
            marginBottom: 24, maxWidth: 640,
          }}>
            Yield analysis.<br />Not broker optimism.
          </h1>
          <p style={{
            fontFamily: 'var(--font-instrument)', fontSize: 17,
            color: 'var(--c-steel)', lineHeight: 1.65, maxWidth: 520,
          }}>
            India&apos;s $650B property market is the largest inefficiently priced asset class in the world.
            The information asymmetry is the opportunity.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '96px 24px' }}>

        {/* ── Interactive Yield Intelligence Tool ── */}
        <ScrollReveal>
          <div style={{ marginBottom: 96 }}>
            <div style={{
              fontFamily: 'var(--font-jetbrains)', fontSize: 10,
              color: 'var(--c-ink-3)', textTransform: 'uppercase',
              letterSpacing: '0.1em', marginBottom: 16,
            }}>
              — Yield Intelligence Tool
            </div>
            <h2 style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(26px, 3vw, 38px)',
              fontWeight: 400, color: 'var(--c-ink)',
              letterSpacing: '-0.03em', lineHeight: 1.05,
              marginBottom: 8,
            }}>
              Model your investment before you decide.
            </h2>
            <p style={{
              fontFamily: 'var(--font-instrument)', fontSize: 14,
              color: 'var(--c-ink-3)', marginBottom: 28, lineHeight: 1.6,
            }}>
              Adjust assumptions and run counterfactual scenarios — metro infrastructure, tech park openings, supply changes — powered by the same world model that drives RentAI&apos;s live analysis.
            </p>
            <YieldCalculator />
          </div>
        </ScrollReveal>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(26,45,51,0.08)', marginBottom: 96 }} />

        {/* Capabilities list */}
        {capabilities.map((c, i) => (
          <ScrollReveal key={i} delay={i * 0.08}>
            <div style={{
              display: 'grid', gridTemplateColumns: '60px 1fr', gap: 40,
              paddingBottom: 56, marginBottom: 56,
              borderBottom: i < capabilities.length - 1 ? '1px solid rgba(26,45,51,0.08)' : 'none',
            }}>
              <div style={{
                fontFamily: 'var(--font-cormorant)', fontSize: 48,
                fontWeight: 300, color: 'rgba(229,225,218,0.9)', lineHeight: 1,
              }}>
                {c.num}
              </div>
              <div>
                <h2 style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: 'clamp(22px, 2.5vw, 32px)',
                  fontWeight: 400, color: 'var(--c-ink)',
                  letterSpacing: '-0.02em', marginBottom: 12, lineHeight: 1.1,
                }}>
                  {c.title}
                </h2>
                <p style={{
                  fontFamily: 'var(--font-instrument)', fontSize: 16,
                  color: 'var(--c-ink-2)', lineHeight: 1.8, maxWidth: 560,
                }}>
                  {c.body}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}

        {/* Micro-market data table */}
        <ScrollReveal>
          <div style={{ marginBottom: 96 }}>
            <div style={{
              fontFamily: 'var(--font-jetbrains)', fontSize: 10,
              color: 'var(--c-ink-3)', textTransform: 'uppercase',
              letterSpacing: '0.1em', marginBottom: 20,
            }}>
              — Bangalore micro-markets · indicative data
            </div>
            <MicroMarketsTable />
          </div>
        </ScrollReveal>

        {/* Waitlist */}
        <ScrollReveal>
          <div style={{ background: 'var(--c-ink)', padding: '48px', borderRadius: 8, maxWidth: 640 }}>
            <h3 style={{
              fontFamily: 'var(--font-cormorant)', fontStyle: 'italic',
              fontSize: 36, fontWeight: 400, color: 'var(--c-paper)',
              marginBottom: 12, letterSpacing: '-0.02em',
            }}>
              Analyse your shortlist.
            </h3>
            <p style={{
              fontFamily: 'var(--font-instrument)', fontSize: 15,
              color: 'var(--c-steel)', marginBottom: 32, lineHeight: 1.65,
            }}>
              Early access in Bangalore, November 2026. Direct line to the founding team.
            </p>
            <WaitlistForm source="for-investors" />
          </div>
        </ScrollReveal>

      </div>
    </div>
  )
}
