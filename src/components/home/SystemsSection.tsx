'use client'
import { motion } from 'framer-motion'

const systems = [
  {
    num: '01',
    headline: 'Ten languages.\nParsed, not translated.',
    body: `Most voice interfaces translate first, then reason. Translation collapses dialectal nuance before intent extraction. RentAI's speech-to-intent engine parses semantic intent natively across Hindi, Tamil, Telugu, Kannada, Marathi, Bengali, Malayalam, Gujarati, Punjabi, and Odia — in the register each speaker uses.`,
    tech: '~19.3% WER on IndicVoices benchmark · Cross-lingual embedding alignment · Native code-switching support · ~140ms end-to-end latency',
    dir: 'ltr',
  },
  {
    num: '02',
    headline: 'The market,\nsimulated. Before it happens.',
    body: `A generative world model learns the latent dynamics of India's property markets from transaction data, infrastructure signals, and demand velocity. The model maintains both a deterministic recurrent state (what the market remembers) and a stochastic latent state (what remains uncertain). Agents plan in imagination — querying states that have not yet occurred — before recommending action.`,
    tech: 'RSSM architecture (Hafner et al., NeurIPS 2023) · Latent: h_t ∈ ℝ⁵¹² (GRU) + z_t ∈ {0,1}^{32×32} · Counterfactual rollouts in latent space',
    dir: 'rtl',
  },
  {
    num: '03',
    headline: 'How your counterpart\nwill negotiate.',
    body: `Standard recommendation models predict what to choose. RentAI's Large Behavioural Model predicts how a specific person will behave in a negotiation — given their history, context, and demonstrated decision patterns. Four to eight parallel agents simulate simultaneous negotiations with different counterpart profiles, mapping the behavioural manifold of a locality before a single message is sent.`,
    tech: 'Inverse RL on transaction trajectories · 4–8 parallel negotiation agents · Hierarchical Agent Memory: episodic + semantic + working · Output: flexibility_score, bias_vector, success_probability',
    dir: 'ltr',
  },
]

export default function SystemsSection() {
  return (
    <section style={{ padding: '120px 24px', background: 'var(--c-paper)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {systems.map((s, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'grid',
              gridTemplateColumns: s.dir === 'ltr' ? '140px 1fr' : '1fr 140px',
              gap: 72, alignItems: 'start',
              paddingBottom: 96,
              borderBottom: i < 2 ? '1px solid rgba(26,45,51,0.08)' : 'none',
              marginBottom: i < 2 ? 96 : 0,
            }}
          >
            <div style={{ order: s.dir === 'rtl' ? 2 : 0 }}>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: 'clamp(80px, 10vw, 140px)',
                  fontWeight: 300, color: 'rgba(229,225,218,0.9)',
                  lineHeight: 0.9, userSelect: 'none',
                }}
              >
                {s.num}
              </motion.div>
            </div>
            <div style={{ order: s.dir === 'rtl' ? 1 : 0 }}>
              <h2 style={{
                fontFamily: 'var(--font-cormorant)',
                fontSize: 'clamp(28px, 3.2vw, 44px)',
                fontWeight: 400, color: 'var(--c-ink)',
                lineHeight: 1.08, letterSpacing: '-0.03em',
                marginBottom: 20, whiteSpace: 'pre-line',
              }}>
                {s.headline}
              </h2>
              <p style={{
                fontFamily: 'var(--font-instrument)', fontSize: 16,
                color: 'var(--c-ink-2)', lineHeight: 1.8,
                maxWidth: 520, marginBottom: 20,
              }}>
                {s.body}
              </p>
              <div style={{
                fontFamily: 'var(--font-jetbrains)', fontSize: 10.5,
                color: 'var(--c-ink-3)', lineHeight: 1.75,
                borderLeft: '2px solid rgba(137,168,178,0.4)',
                paddingLeft: 14,
              }}>
                {s.tech}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
