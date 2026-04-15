import type { Metadata } from 'next'
import RSSMDiagram from '@/components/diagrams/RSSMDiagram'
import LBMDiagram from '@/components/diagrams/LBMDiagram'
import SystemArchDiagram from '@/components/diagrams/SystemArchDiagram'
import ScrollReveal from '@/components/shared/ScrollReveal'
import WaitlistForm from '@/components/shared/WaitlistForm'

export const metadata: Metadata = {
  title: 'Technology — RentAI',
  description: "Three systems. One complete loop. Deep technical overview of RentAI's speech-to-intent, world model, and behavioural intelligence architecture.",
}

function Section({ label, headline, children }: { label: string; headline: string; children: React.ReactNode }) {
  return (
    <ScrollReveal>
      <section style={{ paddingBottom: 96, borderBottom: '1px solid rgba(26,45,51,0.08)', marginBottom: 96 }}>
        <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20 }}>
          — {label}
        </div>
        <h2 style={{
          fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(28px, 3.5vw, 46px)',
          fontWeight: 400, color: 'var(--c-ink)', letterSpacing: '-0.03em',
          lineHeight: 1.05, marginBottom: 32,
        }}>
          {headline}
        </h2>
        {children}
      </section>
    </ScrollReveal>
  )
}

function TechParagraph({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 16, color: 'var(--c-ink-2)', lineHeight: 1.8, maxWidth: 680, marginBottom: 20 }}>
      {children}
    </p>
  )
}

function MonoBlock({ children }: { children: React.ReactNode }) {
  return (
    <pre style={{
      fontFamily: 'var(--font-jetbrains)', fontSize: 12, color: 'var(--c-ink-2)',
      background: 'var(--c-surface)', border: '1px solid rgba(206,201,192,0.6)',
      borderRadius: 6, padding: '16px 20px', overflowX: 'auto',
      lineHeight: 1.7, marginBottom: 24, maxWidth: 680,
    }}>
      {children}
    </pre>
  )
}

export default function TechnologyPage() {
  return (
    <div style={{ background: 'var(--c-paper)', minHeight: '100vh' }}>

      {/* Hero */}
      <div style={{ background: 'var(--c-ink)', padding: '140px 24px 96px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'rgba(137,168,178,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>
            — Technical Architecture
          </div>
          <h1 style={{
            fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(48px, 7vw, 88px)',
            fontWeight: 400, color: 'var(--c-paper)', letterSpacing: '-0.04em',
            lineHeight: 0.95, marginBottom: 24, maxWidth: 700,
          }}>
            Three systems.<br />One complete loop.
          </h1>
          <p style={{
            fontFamily: 'var(--font-instrument)', fontSize: 17,
            color: 'var(--c-steel)', lineHeight: 1.65, maxWidth: 520,
          }}>
            Each layer produces structured output consumed by the next.
            Nothing is approximate. Nothing is decorative.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '96px 24px' }}>

        <Section label="System Overview" headline="Architecture overview">
          <TechParagraph>
            RentAI processes a property query through three sequentially coupled intelligence layers.
            The speech-to-intent engine extracts a structured intent vector from natural language.
            The world model simulates the property market state for the target locality.
            The Large Behavioural Model predicts counterpart decision behaviour using learned inverse RL policies.
          </TechParagraph>
          <div style={{ marginBottom: 40 }}>
            <SystemArchDiagram />
          </div>
          <TechParagraph>
            Each system is independently evaluable and produces a structured output. The composition of all three
            enables a capability that none possesses alone: the ability to plan a negotiation strategy before
            the first message is sent, grounded in simulated market reality and predicted counterpart behaviour.
          </TechParagraph>
        </Section>

        <Section label="System 01" headline="Speech-to-Intent Engine">
          <TechParagraph>
            Standard multilingual systems translate input to English, then apply reasoning in the translation layer.
            This collapses dialectal nuance: a speaker&apos;s register, hedging patterns, and implicit constraints
            are lost before the model sees what they actually meant.
          </TechParagraph>
          <TechParagraph>
            RentAI&apos;s intent parsing operates in a shared cross-lingual semantic embedding space, extracting
            structured intent vectors directly from each supported language. Code-switching — common in Indian urban
            speech — is handled natively rather than segmented and translated.
          </TechParagraph>
          <MonoBlock>
{`Intent vector:
  city          → Bangalore
  locality      → Koramangala
  config        → 2BHK
  budget_max    → ₹28,000
  timeline      → May 2026
  attributes    → [parking, negotiable_landlord]

Embedding dim: 1536
Latency:       ~140ms end-to-end`}
          </MonoBlock>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', lineHeight: 1.7, borderLeft: '2px solid rgba(137,168,178,0.4)', paddingLeft: 14, marginBottom: 24 }}>
            Evaluation: ~19.3% WER on IndicVoices benchmark (top-10 Indian language subset) · Cross-lingual alignment via shared token embedding space · Native code-switching without pre-segmentation
          </div>
        </Section>

        <Section label="System 02" headline="World Model — Recurrent State-Space">
          <TechParagraph>
            Property market reasoning requires modelling latent dynamics — supply-demand pressure, infrastructure
            development pipelines, seasonal patterns — that are not directly observable from transaction records alone.
            A generative world model learns to simulate these dynamics in a compressed latent space.
          </TechParagraph>
          <TechParagraph>
            The architecture maintains two complementary state representations: a deterministic recurrent state
            h_t (propagated by a GRU that encodes market memory) and a stochastic categorical state z_t
            (32 one-hot vectors × 32 categories, capturing market uncertainty). Counterfactual queries — what happens
            to yield if a metro station opens nearby in 2027 — are answered via rollouts in latent space,
            without requiring real market interaction.
          </TechParagraph>
          <div style={{ marginBottom: 40 }}>
            <RSSMDiagram />
          </div>
          <MonoBlock>
{`Training objective (ELBO):
  𝓛 = 𝔼[log p(xₜ|zₜ,hₜ)] − β·KL[q(zₜ|hₜ,xₜ) ∥ p(zₜ|hₜ)]

Market state vector xₜ:
  avg_rent_2bhk      ₹24,200 – ₹27,800
  demand_score       0.88 (Very High)
  supply_score       0.41
  price_trend_6m     +4.2%
  rental_yield       3.9%

Counterfactual (metro +500m):
  yield_delta        +0.4% projected
  confidence         0.71`}
          </MonoBlock>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', lineHeight: 1.7, borderLeft: '2px solid rgba(137,168,178,0.4)', paddingLeft: 14, marginBottom: 24 }}>
            Architecture: RSSM (Recurrent State-Space Model) — Hafner et al., NeurIPS 2023 · Latent state: h_t ∈ ℝ⁵¹² + z_t ∈ {'{0,1}'}^(32×32) categorical · Property simulation: parametric 3D profile from cadastral data + 500m ecosystem model
          </div>
        </Section>

        <Section label="System 03" headline="Large Behavioural Model">
          <TechParagraph>
            Standard recommendation systems predict which option a user will prefer. RentAI&apos;s Large Behavioural
            Model predicts how a specific counterpart will behave in a negotiation — their flexibility, their
            triggers, their decision trajectory under different opening strategies.
          </TechParagraph>
          <TechParagraph>
            The model is trained using inverse reinforcement learning on Indian property transaction data:
            landlord rejection patterns, price negotiation logs, tenant screening behaviour, and outcome records.
            It learns a latent representation of decision-making that captures bias signals, risk tolerance,
            and cultural priors specific to each locality.
          </TechParagraph>
          <div style={{ marginBottom: 40 }}>
            <LBMDiagram />
          </div>
          <TechParagraph>
            At inference time, 4–8 parallel agents are instantiated — one per viable counterpart profile.
            Each agent simulates a complete negotiation thread against its assigned profile. The orchestrator
            reads all simulation outcomes and selects the strategy with the highest expected value.
            This entire process completes in under 1.1 seconds.
          </TechParagraph>
          <MonoBlock>
{`Landlord profile (P-KOR-041):
  flexibility_score      0.78
  avg_response_time      ~9.2 hours
  negotiation_range      9–13% below asking
  bias_detection_score   0.04 (negligible)
  historical_txns        17

Strategy output:
  recommended_offer      ₹24,800
  walk_away_ceiling      ₹26,200
  success_probability    84%`}
          </MonoBlock>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', lineHeight: 1.7, borderLeft: '2px solid rgba(137,168,178,0.4)', paddingLeft: 14, marginBottom: 24 }}>
            Training method: Inverse RL on property transaction trajectories · Memory: Hierarchical Agent Memory (episodic + semantic + working layers) · Multi-agent: 4–8 parallel simulation agents per query · Inspired by: SocioVerse social simulation architecture (2025)
          </div>
        </Section>

        <Section label="Open Questions" headline="Three problems we have not fully solved">
          <TechParagraph>
            We publish these openly. They are tractable. We are working on them.
          </TechParagraph>
          {[
            { n: '01', title: 'Delayed ground truth', body: "Negotiation outcomes arrive weeks after the model's prediction. Standard online learning assumes near-immediate feedback. We are evaluating proxy signals (response rate, counteroffer magnitude) to approximate outcome quality with shorter lag." },
            { n: '02', title: 'Sub-group generalisation', body: 'Behavioural profiles trained on one cultural sub-group within a city may not transfer to another. Koramangala landlord behaviour differs from Jayanagar. Our current approach requires minimum transaction density per micro-market before activation.' },
            { n: '03', title: 'Cold-start accuracy', body: "In new localities with sparse transaction history, the world model's demand simulations have wider confidence intervals. We are designing a structured data collection protocol to reach minimum viable accuracy before commercial activation in each locality." },
          ].map(q => (
            <div key={q.n} style={{ marginBottom: 40, paddingLeft: 0 }}>
              <div style={{ display: 'flex', gap: 24, alignItems: 'start' }}>
                <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: 32, color: 'var(--c-blush)', fontWeight: 300, lineHeight: 1, minWidth: 40 }}>{q.n}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 16, fontWeight: 500, color: 'var(--c-ink)', marginBottom: 8 }}>{q.title}</div>
                  <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-2)', lineHeight: 1.75 }}>{q.body}</p>
                </div>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 16, padding: '20px 24px', background: 'var(--c-surface)', border: '1px solid rgba(206,201,192,0.6)', borderRadius: 6 }}>
            <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 13, color: 'var(--c-ink-3)', marginBottom: 4 }}>Research inquiries</div>
            <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 14, color: 'var(--c-ink)' }}>Yash Balan · yashbalan912005@gmail.com · Hyderabad, India</div>
          </div>
        </Section>

        {/* CTA */}
        <div style={{ textAlign: 'center', paddingTop: 32 }}>
          <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 40, fontWeight: 400, color: 'var(--c-ink)', marginBottom: 16, letterSpacing: '-0.02em' }}>
            See it in practice.
          </h3>
          <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 16, color: 'var(--c-ink-2)', marginBottom: 32 }}>
            Early access opens November 2026 in Bangalore.
          </p>
          <WaitlistForm source="technology" />
        </div>
      </div>
    </div>
  )
}
