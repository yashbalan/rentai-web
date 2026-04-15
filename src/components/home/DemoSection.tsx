'use client'

import { useEffect, useReducer, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ── State machine ────────────────────────────────────────────────────────────
type DemoState = 'idle' | 'input' | 'world_model' | 'behavioural' | 'properties' | 'simulation' | 'negotiation'
type Action = { type: 'ADVANCE_TO'; state: DemoState }

const ORDER: DemoState[] = ['idle', 'input', 'world_model', 'behavioural', 'properties', 'simulation', 'negotiation']

function reducer(state: DemoState, action: Action): DemoState {
  const currentIndex = ORDER.indexOf(state)
  const targetIndex = ORDER.indexOf(action.state)
  return targetIndex > currentIndex ? action.state : state
}

function after(a: DemoState, b: DemoState) {
  return ORDER.indexOf(a) >= ORDER.indexOf(b)
}

// ── Typing hook ──────────────────────────────────────────────────────────────
import { useState } from 'react'

function useTyping(text: string, active: boolean, speed = 18) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!active) { setDisplayed(''); setDone(false); return }
    let i = 0
    const iv = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) { clearInterval(iv); setDone(true) }
    }, speed)
    return () => clearInterval(iv)
  }, [text, active, speed])
  return { displayed, done }
}

// ── Conversation Panel ───────────────────────────────────────────────────────
const USER_MSG = `I need a 2BHK near Koramangala, Bangalore.
Moving May 2026. Under ₹28,000.
Need parking and a reasonable landlord.`

const AGENT_MSG = `Found 4 matches in Koramangala.
One listing is 19% above the locality's fair value for this configuration.
The landlord on the best match has a historically high flexibility score — accepts 9–13% below asking on average.
Your recommended opening offer: ₹24,800.`

const SIM_MSG = `Property simulation available. Rendering 500m ecosystem and structural profile.`

function ConversationPanel({ state }: { state: DemoState }) {
  const agentActive = after(state, 'properties')
  const simActive = after(state, 'simulation')
  const { displayed: agentText, done: agentDone } = useTyping(AGENT_MSG, agentActive)
  const { displayed: simText } = useTyping(SIM_MSG, simActive && agentDone)

  return (
    <div style={{
      background: 'var(--c-surface)',
      border: '1px solid var(--c-border)',
      borderRadius: 8,
      overflow: 'hidden',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 16px',
        borderBottom: '1px solid var(--c-border)',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <div style={{ position: 'relative' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--c-success)' }} />
          {after(state, 'input') && (
            <div style={{
              position: 'absolute', inset: -2,
              borderRadius: '50%',
              border: '1px solid var(--c-success)',
              animation: 'pulse 2s ease-in-out infinite',
            }} />
          )}
        </div>
        <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 13, fontWeight: 500, color: 'var(--c-ink)' }}>
          RentAI Agent
        </span>
        <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-success)', marginLeft: 4 }}>
          Active
        </span>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, padding: 16, display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto' }}>
        {/* User message */}
        <AnimatePresence>
          {after(state, 'input') && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ alignSelf: 'flex-end', maxWidth: '85%' }}
            >
              <div style={{
                background: 'var(--c-blush)',
                padding: '10px 14px',
                borderRadius: '12px 12px 2px 12px',
                fontFamily: 'var(--font-instrument)',
                fontSize: 13,
                color: 'var(--c-ink)',
                lineHeight: 1.6,
                whiteSpace: 'pre-line',
              }}>
                {USER_MSG}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Typing indicator */}
        {after(state, 'input') && !after(state, 'properties') && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: 4, padding: '8px 0' }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                width: 5, height: 5, borderRadius: '50%',
                background: 'var(--c-ink-3)',
                animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
              }} />
            ))}
          </motion.div>
        )}

        {/* Agent message */}
        <AnimatePresence>
          {after(state, 'properties') && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: '90%' }}>
              <div style={{
                fontFamily: 'var(--font-instrument)',
                fontSize: 13,
                color: 'var(--c-ink)',
                lineHeight: 1.7,
                marginBottom: 12,
                whiteSpace: 'pre-line',
              }}>
                {agentText}
                {!agentDone && <span style={{ opacity: 0.5 }}>▍</span>}
              </div>

              {/* Property card */}
              {agentDone && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="prop-card"
                  style={{
                    border: '1px solid var(--c-border)',
                    padding: '12px 14px',
                    borderRadius: 6,
                    background: 'var(--c-white)',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 12, fontWeight: 600, color: 'var(--c-ink)', marginBottom: 8 }}>
                    2BHK · Koramangala · 1,050 sq ft
                  </div>
                  <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink-2)', marginBottom: 4 }}>
                    Listed: ₹27,500/mo · Fair value: ₹24,200–25,800
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                    {['✓ Parking', '✓ High flexibility', 'Demand: Very High'].map(t => (
                      <span key={t} style={{
                        fontFamily: 'var(--font-jetbrains)', fontSize: 10,
                        background: 'var(--c-blush)', padding: '3px 8px',
                        color: 'var(--c-ink-2)',
                      }}>{t}</span>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Simulation message */}
        <AnimatePresence>
          {agentDone && after(state, 'simulation') && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: '90%' }}>
              <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 13, color: 'var(--c-ink)', lineHeight: 1.7 }}>
                {simText}<span style={{ opacity: 0.5 }}>▍</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input bar */}
      <div style={{
        padding: '12px 16px',
        borderTop: '1px solid var(--c-border)',
        display: 'flex',
        gap: 8,
      }}>
        <div style={{
          flex: 1, padding: '8px 12px',
          border: '1px solid var(--c-border)',
          background: 'var(--c-white)',
          borderRadius: 4,
          fontFamily: 'var(--font-instrument)',
          fontSize: 12,
          color: 'var(--c-ink-3)',
        }}>
          Describe what you&apos;re looking for...
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.4)} }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
        .prop-card { transition: border-color 150ms ease, transform 150ms ease; }
        .prop-card:hover { border-color: var(--c-teal); transform: translateX(3px); }
      `}</style>
    </div>
  )
}

// ── Bar component ────────────────────────────────────────────────────────────
function Bar({ value, delay = 0 }: { value: number; delay?: number }) {
  return (
    <div style={{ height: 4, background: 'var(--c-blush)', borderRadius: 2, overflow: 'hidden', marginTop: 6 }}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.8, delay, ease: 'easeOut' }}
        style={{ height: '100%', background: 'var(--c-teal)', borderRadius: 2 }}
      />
    </div>
  )
}

// ── Intelligence Panel ────────────────────────────────────────────────────────
function IntelCard({
  active, num, title, rows,
}: {
  active: boolean
  num: string
  title: string
  rows: { label: string; value: string; barVal?: number }[]
}) {
  return (
    <motion.div
      initial={{ opacity: 0.35, x: 16 }}
      animate={active ? { opacity: 1, x: 0 } : { opacity: 0.35, x: 16 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="intelligence-card"
      style={{
        background: 'var(--c-white)',
        border: `1px solid ${active ? 'var(--c-teal)' : 'var(--c-border)'}`,
        borderRadius: 6,
        padding: '14px 16px',
      }}
    >
      <div style={{
        fontFamily: 'var(--font-jetbrains)',
        fontSize: 10,
        color: active ? 'var(--c-ink-3)' : 'var(--c-border)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        marginBottom: 10,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <span style={{ color: 'var(--c-teal)' }}>{num}</span>
        {title}
        {active && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ marginLeft: 'auto', color: 'var(--c-success)', fontSize: 10 }}
          >
            ✓
          </motion.span>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {rows.map((r, i) => (
          <div key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>{r.label}</span>
              <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink)' }}>{r.value}</span>
            </div>
            {r.barVal !== undefined && active && <Bar value={r.barVal} delay={i * 0.1} />}
          </div>
        ))}
      </div>
    </motion.div>
  )
}

function IntelligencePanel({ state }: { state: DemoState }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <IntelCard
        active={after(state, 'input')}
        num="01"
        title="SPEECH-TO-INTENT LAYER"
        rows={[
          { label: 'Engine', value: 'Sarvam Saaras v3' },
          { label: 'Language', value: 'English (code-mixed)' },
          { label: 'WER', value: '~19.3% (IndicVoices)' },
          { label: 'city', value: '→ Bangalore' },
          { label: 'locality', value: '→ Koramangala' },
          { label: 'budget_max', value: '→ ₹28,000' },
          { label: 'Latency', value: '~140ms' },
        ]}
      />
      <IntelCard
        active={after(state, 'world_model')}
        num="02"
        title="WORLD MODEL · DreamerV3/RSSM"
        rows={[
          { label: 'avg_rent_2bhk', value: '₹24,200–27,800' },
          { label: 'demand_score', value: '0.88 (Very High)', barVal: 88 },
          { label: 'price_trend', value: '+4.2% / 6m' },
          { label: 'supply_score', value: '0.41', barVal: 41 },
          { label: 'rental_yield', value: '3.9%' },
          { label: 'yield_delta (metro)', value: '+0.4% projected' },
        ]}
      />
      <IntelCard
        active={after(state, 'behavioural')}
        num="03"
        title="LARGE BEHAVIOURAL MODEL"
        rows={[
          { label: 'Agents active', value: '4 parallel' },
          { label: 'flexibility', value: '0.78 (High)', barVal: 78 },
          { label: 'avg_response', value: '~9.2 hours' },
          { label: 'neg_range', value: '9–13% below ask' },
          { label: 'bias_score', value: '0.04 (negligible)' },
          { label: 'Recommended opening', value: '₹24,800' },
          { label: 'Success probability', value: '84%', barVal: 84 },
        ]}
      />
    </div>
  )
}

// ── Property Sim View ────────────────────────────────────────────────────────
function PropertySimView() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
    >
      {/* Isometric building */}
      <div style={{ border: '1px solid var(--c-border)', borderRadius: 6, overflow: 'hidden', background: 'var(--c-surface)' }}>
        <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--c-border)' }}>
          <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Structural Profile
          </span>
        </div>
        <div style={{ padding: 16, display: 'flex', justifyContent: 'center' }}>
          <svg width="120" height="160" viewBox="0 0 120 160">
            {/* Building floors */}
            {Array.from({ length: 10 }, (_, i) => {
              const y = 150 - i * 14
              const isTarget = i === 3
              return (
                <rect
                  key={i}
                  x={20} y={y - 12} width={80} height={12}
                  fill={isTarget ? 'var(--c-teal)' : i % 2 === 0 ? 'var(--c-blush)' : 'var(--c-steel)'}
                  stroke="var(--c-border)"
                  strokeWidth={0.5}
                  opacity={isTarget ? 1 : 0.7}
                />
              )
            })}
            {/* Labels */}
            <line x1={104} y1={108} x2={116} y2={108} stroke="var(--c-teal)" strokeWidth={0.5} />
            <text x={118} y={111} fontSize={7} fill="var(--c-teal)" fontFamily="monospace">Floor 4</text>
          </svg>
        </div>
        <div style={{ padding: '0 14px 10px', fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)' }}>
          1,050 sq ft · Floor 4/10 · SE-facing
        </div>
      </div>

      {/* Ecosystem map */}
      <div style={{ border: '1px solid var(--c-border)', borderRadius: 6, overflow: 'hidden', background: 'var(--c-surface)' }}>
        <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--c-border)' }}>
          <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            500m Ecosystem
          </span>
        </div>
        <div style={{ padding: 16, display: 'flex', justifyContent: 'center' }}>
          <svg width="140" height="140" viewBox="0 0 140 140">
            {/* Concentric rings */}
            {[60, 42, 24].map((r, i) => (
              <circle key={i} cx={70} cy={70} r={r} fill="none" stroke="var(--c-border)" strokeWidth={0.5} strokeDasharray={i === 0 ? '3,3' : '2,2'} />
            ))}
            {/* Property dot with pulse */}
            <circle cx={70} cy={70} r={5} fill="var(--c-teal)" />
            <circle cx={70} cy={70} r={9} fill="none" stroke="var(--c-teal)" strokeWidth={0.5} opacity={0.4} />
            {/* POI dots */}
            <circle cx={52} cy={55} r={3} fill="var(--c-steel)" /><text x={44} y={48} fontSize={6} fill="var(--c-ink-3)">Metro</text>
            <circle cx={88} cy={58} r={3} fill="var(--c-success)" /><text x={91} y={61} fontSize={6} fill="var(--c-ink-3)">Hospital</text>
            <circle cx={45} cy={88} r={3} fill="#B8923A" /><text x={37} y={100} fontSize={6} fill="var(--c-ink-3)">School</text>
            <circle cx={95} cy={85} r={3} fill="var(--c-ink-3)" /><text x={98} y={88} fontSize={6} fill="var(--c-ink-3)">Market</text>
          </svg>
        </div>
        <div style={{ padding: '0 14px 10px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[['Connectivity', '8.4/10'], ['Amenity', '7.2/10'], ['Safety', '8.1/10']].map(([k, v]) => (
            <span key={k} style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)' }}>
              {k}: <strong style={{ color: 'var(--c-ink)' }}>{v}</strong>
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ── Negotiation View ────────────────────────────────────────────────────────
const timeline = [
  { time: '10:32 AM', sender: 'RentAI', msg: 'Interested in the unit. Background: salaried, ₹85k/mo, 3 references available. Proposing ₹24,800.', auto: false },
  { time: '2:14 PM', sender: 'Landlord', msg: 'Thanks. Can do ₹26,000.', auto: false },
  { time: '2:16 PM', sender: 'RentAI', msg: 'Appreciate the response. Given current comparable listings at ₹24,200–25,800 and 3-month advance payment offered, ₹25,200 is our position.', auto: true },
  { time: '4:41 PM', sender: 'Landlord', msg: '₹25,200. Let\'s proceed.', auto: false },
]

function NegotiationView() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
    >
      <div style={{ border: '1px solid var(--c-border)', borderRadius: 6, overflow: 'hidden', background: 'var(--c-white)' }}>
        <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--c-border)' }}>
          <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Negotiation Timeline</span>
        </div>
        <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {timeline.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginBottom: 4 }}>
                <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', minWidth: 48 }}>{t.time}</span>
                <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, fontWeight: 600, color: t.sender === 'RentAI' ? 'var(--c-teal)' : 'var(--c-ink)' }}>{t.sender}</span>
                {t.auto && <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-teal)', fontStyle: 'italic' }}>autonomous</span>}
              </div>
              <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink-2)', lineHeight: 1.5, paddingLeft: 56 }}>{t.msg}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Outcome */}
      <div style={{ border: '1px solid var(--c-border)', borderRadius: 6, padding: '14px 16px', background: 'var(--c-white)' }}>
        {[
          ['Listed', '₹27,500/mo', false],
          ['Agreed', '₹25,200/mo', false],
          ['Saved', '₹2,300/mo · ₹27,600/yr', true],
          ['Time', '6h 9min (autonomous)', false],
        ].map(([k, v, highlight]) => (
          <div key={k as string} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 12, color: 'var(--c-ink-3)' }}>{k}</span>
            <span style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 18,
              color: highlight ? 'var(--c-success)' : 'var(--c-ink)',
              fontWeight: highlight ? 500 : 400,
            }}>{v}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ── Right Panel (switches between sim and negotiation) ────────────────────────
function RightPanel({ state }: { state: DemoState }) {
  if (after(state, 'negotiation')) return <NegotiationView />
  if (after(state, 'simulation')) return <PropertySimView />
  return (
    <div style={{
      border: '1px dashed var(--c-border)',
      borderRadius: 6,
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--c-ink-3)',
      fontFamily: 'var(--font-jetbrains)',
      fontSize: 11,
    }}>
      Simulation pending…
    </div>
  )
}

// ── Main Demo Section ────────────────────────────────────────────────────────
export default function DemoSection() {
  const [state, dispatch] = useReducer(reducer, 'idle')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const thresholds: Array<{ progress: number; state: DemoState }> = [
      { progress: 0.12, state: 'input' },
      { progress: 0.26, state: 'world_model' },
      { progress: 0.42, state: 'behavioural' },
      { progress: 0.58, state: 'properties' },
      { progress: 0.74, state: 'simulation' },
      { progress: 0.9, state: 'negotiation' },
    ]

    const updateState = () => {
      const rect = el.getBoundingClientRect()
      const total = rect.height + window.innerHeight
      const progress = Math.min(Math.max((window.innerHeight - rect.top) / total, 0), 1)

      thresholds.forEach((threshold) => {
        if (progress >= threshold.progress) {
          dispatch({ type: 'ADVANCE_TO', state: threshold.state })
        }
      })
    }

    const attachScrollTracking = () => {
      updateState()
      window.addEventListener('scroll', updateState, { passive: true })
      window.addEventListener('resize', updateState)
    }

    const detachScrollTracking = () => {
      window.removeEventListener('scroll', updateState)
      window.removeEventListener('resize', updateState)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          attachScrollTracking()
        } else {
          detachScrollTracking()
        }
      },
      { threshold: [0, 0.15, 0.3, 0.5, 0.7] }
    )
    observer.observe(el)

    updateState()

    return () => {
      observer.disconnect()
      detachScrollTracking()
    }
  }, [])

  return (
    <section ref={ref} style={{ padding: '120px 24px', background: 'var(--c-paper)', minHeight: '120vh' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>
            — LIVE DEMONSTRATION
          </div>
          <h2 style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(36px, 4vw, 52px)',
            fontWeight: 400,
            color: 'var(--c-ink)',
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
          }}>
            One query. Three layers. Full intelligence.
          </h2>
        </div>

        {/* Three-column grid */}
        <div
          className="demo-grid demo-three-col"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 24,
            alignItems: 'start',
          }}
        >
          <ConversationPanel state={state} />
          <IntelligencePanel state={state} />
          <RightPanel state={state} />
        </div>

        {/* Social proof tags */}
        <div style={{ marginTop: 48, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {['No broker fee', '10 Indian languages', 'Launches Bangalore — Nov 2026'].map(t => (
            <span key={t} style={{
              fontFamily: 'var(--font-jetbrains)', fontSize: 11,
              background: 'var(--c-blush)', border: '1px solid var(--c-border)',
              padding: '6px 12px', color: 'var(--c-ink-3)',
            }}>{t}</span>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .demo-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
