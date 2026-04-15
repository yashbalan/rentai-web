'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WaitlistForm from '@/components/shared/WaitlistForm'

/* ── Processing timeline (from v2 skill AgentSection spec) ── */
const TIMELINE = [
  { t: '0ms',    label: 'Intent parsed',              sub: 'Speech-to-intent, 10 languages' },
  { t: '140ms',  label: 'Market state simulated',     sub: 'World model RSSM activated' },
  { t: '380ms',  label: '4 agents instantiated',      sub: 'Parallel negotiation sims' },
  { t: '820ms',  label: 'Strategy selected',          sub: 'Highest expected outcome' },
  { t: '1.1s',   label: 'First message sent',         sub: 'Autonomous negotiation begins' },
]

/* ── Step data panels ── */
const STEPS = [
  {
    num: '01',
    title: 'You describe what you want',
    body: 'In any of 10 Indian languages — or English, or a mix. RentAI parses your intent: locality, configuration, budget, timeline, specific requirements. No form. No dropdown. One sentence.',
    detail: 'Speech-to-intent engine extracts a structured vector in under 140ms. Dialectal nuance, code-switching, and implicit constraints are preserved.',
    panel: 'nlp',
  },
  {
    num: '02',
    title: 'RentAI simulates the market',
    body: 'The world model activates for your target locality. It simulates current demand and supply state, calculates fair value ranges, and projects market conditions over your expected occupancy.',
    detail: 'RSSM architecture: deterministic recurrent state (market memory) + stochastic latent state (market uncertainty). Counterfactuals computed in latent space.',
    panel: 'world',
  },
  {
    num: '03',
    title: 'You receive full intelligence on every match',
    body: 'Each matching property arrives with exact deviation from fair value, landlord flexibility score, recommended opening offer, and a 500m ecosystem analysis.',
    detail: '4–8 parallel agent simulations run before you see the recommendation. The strategy shown has the highest expected outcome across the ensemble.',
    panel: 'intel',
  },
  {
    num: '04',
    title: 'RentAI negotiates on your behalf',
    body: 'Once you select a property, RentAI sends the opening inquiry, handles counteroffers, and maintains a principled negotiation position grounded in market data.',
    detail: 'Fully autonomous. You set a walk-away price. RentAI handles all communication. You receive a notification when agreement is reached.',
    panel: 'nego',
  },
  {
    num: '05',
    title: 'You sign',
    body: 'The agreed terms are documented. Landlord verified, property profiled, market rate confirmed. You walk in knowing the outcome before you arrive.',
    detail: 'Average time from first query to signed agreement: under 48 hours. Median time without RentAI: 3–6 weeks.',
    panel: 'sign',
  },
]

/* ── Bar helper ── */
function Bar({ pct, color = 'var(--c-teal)', delay = 0 }: { pct: number; color?: string; delay?: number }) {
  return (
    <div style={{ height: 4, background: 'rgba(206,201,192,0.4)', borderRadius: 2, overflow: 'hidden' }}>
      <motion.div
        initial={{ width: 0 }} animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, delay, ease: 'easeOut' }}
        style={{ height: '100%', background: color, borderRadius: 2 }}
      />
    </div>
  )
}

function Row({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
      <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>{label}</span>
      <span style={{ fontFamily: mono ? 'var(--font-jetbrains)' : 'var(--font-instrument)', fontSize: 12, color: 'var(--c-ink)' }}>{value}</span>
    </div>
  )
}

/* ── Individual step panels ── */
function NLPPanel() {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-teal)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>
        01 · Speech-to-Intent Layer · Active
      </div>
      <div style={{ background: 'var(--c-paper)', border: '1px solid var(--c-border)', borderRadius: 6, padding: '14px 16px', marginBottom: 12 }}>
        <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', marginBottom: 10 }}>Parsed intent vector</div>
        {[
          ['city',       'Bangalore'],
          ['locality',   'Koramangala'],
          ['config',     '2BHK'],
          ['budget_max', '₹28,000 / mo'],
          ['timeline',   'May 2026'],
          ['attributes', 'parking · flexible landlord'],
        ].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', gap: 12, marginBottom: 6 }}>
            <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-teal)', minWidth: 80 }}>{k}</span>
            <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink)' }}>→ {v}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { label: 'Engine', value: 'Sarvam Saaras v3' },
          { label: 'WER', value: '~19.3% IndicVoices' },
          { label: 'Latency', value: '~140ms' },
          { label: 'Embed dim', value: '1536' },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: 'var(--c-paper)', border: '1px solid rgba(206,201,192,0.5)', borderRadius: 4, padding: '8px 10px' }}>
            <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 9, color: 'var(--c-ink-3)', marginBottom: 2 }}>{label}</div>
            <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink)' }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function WorldPanel() {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-teal)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>
        02 · World Model · RSSM Active
      </div>
      <div style={{ background: 'var(--c-paper)', border: '1px solid var(--c-border)', borderRadius: 6, padding: '14px 16px', marginBottom: 10 }}>
        <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', marginBottom: 12 }}>Koramangala market state</div>
        {[
          { label: 'Fair value range', value: '₹24,200 – ₹27,800', bar: false },
          { label: 'Demand score', value: '0.88', bar: true, pct: 88 },
          { label: 'Price trend (6m)', value: '+4.2%', bar: false },
          { label: 'Supply score', value: '0.41', bar: true, pct: 41 },
          { label: 'Rental yield', value: '3.9%', bar: false },
        ].map(({ label, value, bar, pct }, i) => (
          <div key={label} style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: bar ? 5 : 0 }}>
              <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>{label}</span>
              <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink)' }}>{value}</span>
            </div>
            {bar && <Bar pct={pct!} delay={i * 0.1} />}
          </div>
        ))}
      </div>
      <div style={{ background: 'rgba(137,168,178,0.07)', border: '1px solid rgba(137,168,178,0.25)', borderRadius: 5, padding: '10px 12px' }}>
        <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-teal)', marginBottom: 6, letterSpacing: '0.08em' }}>COUNTERFACTUAL · metro proximity</div>
        <Row label="Yield delta (projected)" value="+0.4%" mono />
        <Row label="Capital uplift" value="+8–12%" mono />
        <Row label="Confidence" value="0.71" mono />
      </div>
    </div>
  )
}

function IntelPanel() {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-teal)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>
        03 · Match Intelligence · 4 agents
      </div>
      <div style={{ border: '1px solid rgba(137,168,178,0.45)', borderRadius: 6, padding: '14px 16px', marginBottom: 10, background: 'var(--c-surface)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 13, fontWeight: 500, color: 'var(--c-ink)', marginBottom: 2 }}>2BHK · Koramangala · 1,050 sqft</div>
            <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)' }}>Floor 4 · SE-facing · Parking ✓</div>
          </div>
          <span style={{ background: 'rgba(74,140,110,0.12)', color: 'var(--c-success)', fontFamily: 'var(--font-jetbrains)', fontSize: 9, padding: '3px 8px', borderRadius: 3 }}>BEST MATCH</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
          {[
            { l: 'Listed',     v: '₹27,500/mo' },
            { l: 'Fair value', v: '₹24,200–25,800' },
            { l: 'Deviation',  v: '+13% overpriced' },
            { l: 'Demand',     v: '0.88 · Very High' },
          ].map(({ l, v }) => (
            <div key={l}>
              <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 10, color: 'var(--c-ink-3)', marginBottom: 1 }}>{l}</div>
              <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink)' }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(206,201,192,0.5)', paddingTop: 10 }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', marginBottom: 8, letterSpacing: '0.06em' }}>LANDLORD PROFILE · P-KOR-041</div>
          <div style={{ marginBottom: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>Flexibility score</span>
              <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-teal)' }}>0.78</span>
            </div>
            <Bar pct={78} />
          </div>
          <Row label="Negotiation range" value="9–13% below ask" mono />
          <Row label="Avg response" value="~9.2 hours" mono />
        </div>
      </div>
      <div style={{ background: 'var(--c-ink)', borderRadius: 5, padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-steel)' }}>Recommended opening offer</span>
        <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: 22, color: 'var(--c-paper)', letterSpacing: '-0.02em' }}>₹24,800</span>
      </div>
    </div>
  )
}

function NegoPanel() {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-teal)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>
        04 · Autonomous Negotiation
      </div>
      <div style={{ border: '1px solid var(--c-border)', borderRadius: 6, overflow: 'hidden', marginBottom: 10 }}>
        {[
          { side: 'ai',   time: '10:32 AM', msg: 'Interested in the unit. Background: salaried, ₹85k/mo, 3 references. Proposing ₹24,800.' },
          { side: 'LL',   time: '2:14 PM',  msg: 'Thanks. Can do ₹26,000.' },
          { side: 'ai',   time: '2:16 PM',  msg: 'Given comparables at ₹24,200–25,800 and 3-month advance offered, ₹25,200 is our position.' },
          { side: 'LL',   time: '4:41 PM',  msg: '₹25,200. Let\'s proceed.' },
        ].map((m, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, x: m.side === 'ai' ? -10 : 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.18 }}
            style={{
              padding: '10px 14px',
              background: m.side === 'ai' ? 'rgba(137,168,178,0.07)' : 'var(--c-surface)',
              borderBottom: i < 3 ? '1px solid rgba(206,201,192,0.4)' : 'none',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: m.side === 'ai' ? 'var(--c-teal)' : 'var(--c-ink-3)', letterSpacing: '0.05em' }}>
                {m.side === 'ai' ? 'RentAI (autonomous)' : 'Landlord'}
              </span>
              <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)' }}>{m.time}</span>
            </div>
            <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 12, color: 'var(--c-ink-2)', lineHeight: 1.5, margin: 0 }}>{m.msg}</p>
          </motion.div>
        ))}
      </div>
      <div style={{ border: '1px solid rgba(74,140,110,0.4)', borderRadius: 5, padding: '12px 14px', background: 'rgba(74,140,110,0.05)' }}>
        {[
          { l: 'Listed',  v: '₹27,500/mo' },
          { l: 'Agreed',  v: '₹25,200/mo' },
          { l: 'Saved',   v: '₹2,300/mo · ₹27,600/yr' },
          { l: 'Time',    v: '6h 9min  (autonomous)' },
        ].map(({ l, v }) => (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>{l}</span>
            <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: l === 'Saved' ? 'var(--c-success)' : 'var(--c-ink)' }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SignPanel() {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-teal)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>
        05 · Agreement confirmed
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
        <div style={{ background: 'rgba(137,168,178,0.08)', border: '1px solid rgba(137,168,178,0.3)', borderRadius: 6, padding: '18px 16px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 40, fontWeight: 400, color: 'var(--c-teal)', lineHeight: 1, marginBottom: 6 }}>48h</div>
          <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>With RentAI</div>
        </div>
        <div style={{ background: 'rgba(206,201,192,0.2)', border: '1px solid var(--c-border)', borderRadius: 6, padding: '18px 16px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 40, fontWeight: 400, color: 'var(--c-ink-3)', lineHeight: 1, marginBottom: 6 }}>3–6w</div>
          <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>Without</div>
        </div>
      </div>
      {[
        { icon: '✓', label: 'Landlord verified', done: true },
        { icon: '✓', label: 'Property profiled (structural + ecosystem)', done: true },
        { icon: '✓', label: 'Market rate confirmed', done: true },
        { icon: '✓', label: 'Agreement negotiated autonomously', done: true },
        { icon: '✓', label: 'Terms documented', done: true },
      ].map(({ icon, label, done }, i) => (
        <motion.div key={label}
          initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}
        >
          <span style={{ color: 'var(--c-success)', fontFamily: 'var(--font-jetbrains)', fontSize: 12 }}>{icon}</span>
          <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 13, color: 'var(--c-ink-2)' }}>{label}</span>
        </motion.div>
      ))}
    </div>
  )
}

const PANELS: Record<string, React.ReactNode> = {
  nlp:   <NLPPanel />,
  world: <WorldPanel />,
  intel: <IntelPanel />,
  nego:  <NegoPanel />,
  sign:  <SignPanel />,
}

export default function HowItWorksContent() {
  const [active, setActive] = useState(0)
  const [timelineDone, setTimelineDone] = useState(false)
  const tlRef = useRef<HTMLDivElement>(null)

  /* Trigger timeline animation when it enters viewport */
  useEffect(() => {
    const el = tlRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setTimelineDone(true) }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div style={{ background: 'var(--c-paper)', minHeight: '100vh' }}>

      {/* Dark hero */}
      <div style={{ background: 'var(--c-ink)', padding: '140px 24px 96px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'rgba(137,168,178,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>— Process</div>
            <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(44px, 6.5vw, 80px)', fontWeight: 400, color: 'var(--c-paper)', letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 24, maxWidth: 680 }}>
              From first thought<br />to signed deal.
            </h1>
            <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 17, color: 'var(--c-steel)', lineHeight: 1.65, maxWidth: 500 }}>
              Everything a broker does. In one conversation. In under 48 hours.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Processing Timeline strip */}
      <div ref={tlRef} style={{ background: 'var(--c-ink)', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '32px 24px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'rgba(137,168,178,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>System processing · per query</div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 0, position: 'relative' }}>
            {/* Progress line */}
            <div style={{ position: 'absolute', top: 10, left: 10, right: 10, height: 1, background: 'rgba(255,255,255,0.08)' }} />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: timelineDone ? 'calc(100% - 20px)' : 0 }}
              transition={{ duration: 1.4, delay: 0.3, ease: 'easeOut' }}
              style={{ position: 'absolute', top: 10, left: 10, height: 1, background: 'var(--c-teal)', transformOrigin: 'left' }}
            />
            {TIMELINE.map((t, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: i === 0 ? 'flex-start' : i === TIMELINE.length - 1 ? 'flex-end' : 'center', position: 'relative', paddingTop: 0 }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: timelineDone ? 1 : 0 }}
                  transition={{ delay: 0.3 + i * 0.22, type: 'spring', stiffness: 400, damping: 20 }}
                  style={{ width: 20, height: 20, borderRadius: '50%', background: i === 0 ? 'var(--c-teal)' : 'var(--c-ink-2)', border: '2px solid var(--c-teal)', marginBottom: 10, position: 'relative', zIndex: 1 }}
                />
                <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-teal)', marginBottom: 3, textAlign: i === 0 ? 'left' : i === TIMELINE.length - 1 ? 'right' : 'center' }}>{t.t}</div>
                <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-steel)', lineHeight: 1.4, textAlign: i === 0 ? 'left' : i === TIMELINE.length - 1 ? 'right' : 'center', maxWidth: 100 }}>{t.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Steps + Panel */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }} className="how-grid">

          {/* Left: step list */}
          <div style={{ position: 'sticky', top: 80 }}>
            {STEPS.map((s, i) => (
              <motion.div key={i}
                onClick={() => setActive(i)}
                whileHover={{ x: 4 }}
                style={{
                  cursor: 'pointer',
                  display: 'grid', gridTemplateColumns: '56px 1fr',
                  gap: 24, paddingBottom: 28, marginBottom: 28,
                  borderBottom: i < STEPS.length - 1 ? '1px solid rgba(26,45,51,0.07)' : 'none',
                  opacity: active === i ? 1 : 0.45,
                  transition: 'opacity 200ms ease',
                  borderLeft: active === i ? '2px solid var(--c-teal)' : '2px solid transparent',
                  paddingLeft: 12,
                }}
              >
                <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 44, fontWeight: 300, color: active === i ? 'var(--c-teal)' : 'var(--c-blush)', lineHeight: 1, transition: 'color 200ms ease' }}>{s.num}</div>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(18px, 2vw, 24px)', fontWeight: 400, color: 'var(--c-ink)', letterSpacing: '-0.02em', marginBottom: 8, lineHeight: 1.15 }}>{s.title}</h2>
                  {active === i && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                      <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 13, color: 'var(--c-ink-2)', lineHeight: 1.7, marginBottom: 10 }}>{s.body}</p>
                      <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', lineHeight: 1.7, borderLeft: '2px solid rgba(137,168,178,0.35)', paddingLeft: 10 }}>{s.detail}</div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: animated data panel */}
          <div style={{ position: 'sticky', top: 80 }}>
            <AnimatePresence mode="wait">
              <motion.div key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  border: '1px solid rgba(206,201,192,0.6)',
                  borderRadius: 10, padding: 24,
                  background: 'var(--c-surface)',
                  minHeight: 340,
                }}
              >
                {PANELS[STEPS[active].panel]}
              </motion.div>
            </AnimatePresence>

            {/* Step nav dots */}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 20 }}>
              {STEPS.map((_, i) => (
                <button key={i} onClick={() => setActive(i)} style={{
                  width: active === i ? 24 : 8, height: 8, borderRadius: 4,
                  background: active === i ? 'var(--c-teal)' : 'var(--c-border)',
                  border: 'none', cursor: 'pointer',
                  transition: 'all 250ms ease',
                }} />
              ))}
            </div>
          </div>
        </div>

        {/* Waitlist */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} style={{ marginTop: 96 }}>
          <div style={{ background: 'var(--c-ink)', padding: '48px', borderRadius: 8, maxWidth: 640 }}>
            <h3 style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: 36, fontWeight: 400, color: 'var(--c-paper)', marginBottom: 12 }}>Ready when you are.</h3>
            <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-steel)', marginBottom: 32, lineHeight: 1.65 }}>Bangalore launch, November 2026. Join to be among the first hundred users.</p>
            <WaitlistForm source="how-it-works" />
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .how-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
