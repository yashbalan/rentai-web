'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WaitlistForm from '@/components/shared/WaitlistForm'

/* ── Mock inquiries ── */
const INQUIRIES = [
  {
    name: 'Priya S.',
    role: 'Software Engineer · Infosys',
    income: '₹95,000/mo',
    score: 0.87,
    stability: 0.92, history: 0.81, income_v: 0.94, risk: 0.88,
    status: 'QUALIFIED',
    detail: 'Consistent rental history across 3 properties. Income verified via employer portal. No prior disputes. Advance: 3 months offered.',
  },
  {
    name: 'Arjun M.',
    role: 'Senior Analyst · Deloitte',
    income: '₹78,000/mo',
    score: 0.79,
    stability: 0.85, history: 0.74, income_v: 0.88, risk: 0.71,
    status: 'QUALIFIED',
    detail: '2 prior tenancies. One short-notice exit (flagged, low-weight). Income stable 24+ months. Background check complete.',
  },
  {
    name: 'Rohit P.',
    role: 'Freelance consultant',
    income: 'Verifying…',
    score: null,
    stability: null, history: null, income_v: null, risk: null,
    status: 'SCREENING',
    detail: 'Income verification in progress. Rental history: 1 record found. Awaiting additional signals.',
  },
]

/* ── Market rate comparison data ── */
const MARKET_DATA = {
  locality: 'Koramangala 5th Block',
  config: '2BHK · ~1,000 sqft',
  fairLow: 24200, fairHigh: 27800,
  asking: 29500,
  portals: 31000,
}

function Bar({ pct, color = 'var(--c-teal)', delay = 0 }: { pct: number; color?: string; delay?: number }) {
  return (
    <div style={{ height: 4, background: 'rgba(206,201,192,0.35)', borderRadius: 2, overflow: 'hidden' }}>
      <motion.div
        initial={{ width: 0 }} animate={{ width: `${pct}%` }}
        transition={{ duration: 0.75, delay, ease: 'easeOut' }}
        style={{ height: '100%', background: color, borderRadius: 2 }}
      />
    </div>
  )
}

export default function LandlordsContent() {
  const [openInquiry, setOpenInquiry] = useState<number | null>(0)
  const [marketAsking, setMarketAsking] = useState(29500)
  const fv = MARKET_DATA.fairLow
  const fvHigh = MARKET_DATA.fairHigh
  const delta = ((marketAsking - (fv + fvHigh) / 2) / ((fv + fvHigh) / 2) * 100)

  return (
    <div style={{ background: 'var(--c-paper)', minHeight: '100vh' }}>

      {/* Dark hero */}
      <div style={{ background: 'var(--c-ink)', padding: '140px 24px 96px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'rgba(137,168,178,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>— For Landlords</div>
            <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(44px, 6.5vw, 80px)', fontWeight: 400, color: 'var(--c-paper)', letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 24, maxWidth: 640 }}>
              Your next tenant.<br />Scored before they knock.
            </h1>
            <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 17, color: 'var(--c-steel)', lineHeight: 1.65, maxWidth: 500 }}>
              Conversational listing. Tenant quality scoring. Market rate intelligence. One platform.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            style={{ display: 'flex', gap: 40, marginTop: 48, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 32, flexWrap: 'wrap' }}>
            {[
              { n: '3', l: 'qualified leads from every 27 portal inquiries' },
              { n: '0.04', l: 'avg bias-signal score (negligible)' },
              { n: '9.1h', l: 'avg time to shortlist delivery' },
            ].map(({ n, l }) => (
              <div key={l}>
                <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 32, color: 'var(--c-teal)', letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 4 }}>{n}</div>
                <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-steel)', maxWidth: 180 }}>{l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px' }}>

        {/* ── Inquiry Scoring Demo ── */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ marginBottom: 96 }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>— Tenant Quality Scoring</div>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 400, color: 'var(--c-ink)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 8 }}>
            Every inquiry arrives pre-scored.
          </h2>
          <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-3)', marginBottom: 32, lineHeight: 1.65, maxWidth: 560 }}>
            You read the signal, not the stack. Income verification, employment stability, rental history, and risk score — ready before you open the message.
          </p>

          {/* Inbox transformation banner */}
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 28, padding: '16px 20px', background: 'var(--c-surface)', border: '1px solid var(--c-border)', borderRadius: 6, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 140 }}>
              <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Portal inbox</div>
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                {Array.from({ length: 9 }).map((_, i) => (
                  <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                    style={{ width: 22, height: 22, borderRadius: 3, background: 'rgba(206,201,192,0.5)', border: '1px solid var(--c-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: 9 }}>?</span>
                  </motion.div>
                ))}
                <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', alignSelf: 'center', marginLeft: 4 }}>+18 more</div>
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 24, color: 'var(--c-teal)', padding: '0 8px' }}>→</div>
            <div style={{ flex: 1, minWidth: 140 }}>
              <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-teal)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>RentAI shortlist</div>
              <div style={{ display: 'flex', gap: 4 }}>
                {['Priya S.', 'Arjun M.', 'Ananya R.'].map(n => (
                  <motion.div key={n} whileHover={{ y: -2, borderColor: 'var(--c-teal)' }}
                    style={{ padding: '5px 10px', borderRadius: 3, background: 'rgba(74,140,110,0.1)', border: '1px solid rgba(74,140,110,0.3)', fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-success)', transition: 'all 150ms ease' }}>
                    {n}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Inquiry list */}
          <div style={{ border: '1px solid var(--c-border)', borderRadius: 8, overflow: 'hidden' }}>
            {INQUIRIES.map((inq, i) => (
              <div key={i} style={{ borderBottom: i < INQUIRIES.length - 1 ? '1px solid rgba(206,201,192,0.4)' : 'none' }}>
                <motion.div
                  onClick={() => setOpenInquiry(openInquiry === i ? null : i)}
                  whileHover={{ background: 'rgba(241,240,232,0.7)' }}
                  style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer', background: openInquiry === i ? 'var(--c-surface)' : 'transparent', transition: 'background 150ms ease', flexWrap: 'wrap' }}
                >
                  {/* Avatar */}
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: inq.status === 'QUALIFIED' ? 'rgba(74,140,110,0.15)' : 'rgba(206,201,192,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: 16, color: inq.status === 'QUALIFIED' ? 'var(--c-success)' : 'var(--c-ink-3)' }}>{inq.name[0]}</span>
                  </div>
                  <div style={{ flex: 1, minWidth: 140 }}>
                    <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 14, fontWeight: 500, color: 'var(--c-ink)', marginBottom: 2 }}>{inq.name}</div>
                    <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 12, color: 'var(--c-ink-3)' }}>{inq.role}</div>
                  </div>
                  <div style={{ minWidth: 100 }}>
                    <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink-2)', marginBottom: 3 }}>{inq.income}</div>
                    {inq.score !== null ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ flex: 1, height: 3, background: 'rgba(206,201,192,0.4)', borderRadius: 2, overflow: 'hidden', width: 64 }}>
                          <motion.div initial={{ width: 0 }} animate={{ width: `${inq.score * 100}%` }} transition={{ duration: 0.7, delay: i * 0.1 }}
                            style={{ height: '100%', background: inq.score > 0.8 ? 'var(--c-success)' : 'var(--c-teal)', borderRadius: 2 }} />
                        </div>
                        <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: inq.score > 0.8 ? 'var(--c-success)' : 'var(--c-teal)' }}>{inq.score}</span>
                      </div>
                    ) : (
                      <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)' }}>scoring…</span>
                    )}
                  </div>
                  <span style={{
                    padding: '3px 10px', borderRadius: 3, fontFamily: 'var(--font-jetbrains)', fontSize: 9,
                    background: inq.status === 'QUALIFIED' ? 'rgba(74,140,110,0.1)' : 'rgba(184,146,58,0.1)',
                    color: inq.status === 'QUALIFIED' ? 'var(--c-success)' : 'var(--c-warning)',
                    letterSpacing: '0.06em',
                  }}>{inq.status}</span>
                  <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', marginLeft: 4 }}>{openInquiry === i ? '▲' : '▼'}</span>
                </motion.div>

                <AnimatePresence>
                  {openInquiry === i && inq.score !== null && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '16px 20px 20px', background: 'rgba(241,240,232,0.5)', borderTop: '1px solid rgba(206,201,192,0.4)' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 14 }}>
                          {[
                            { l: 'Employment stability', v: inq.stability! },
                            { l: 'Rental history',       v: inq.history! },
                            { l: 'Income verification',  v: inq.income_v! },
                            { l: 'Risk composite',       v: inq.risk! },
                          ].map(({ l, v }, j) => (
                            <div key={l}>
                              <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 10, color: 'var(--c-ink-3)', marginBottom: 5 }}>{l}</div>
                              <Bar pct={v * 100} color={v > 0.8 ? 'var(--c-success)' : 'var(--c-teal)'} delay={j * 0.08} />
                              <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink)', marginTop: 3 }}>{v}</div>
                            </div>
                          ))}
                        </div>
                        <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 12, color: 'var(--c-ink-2)', lineHeight: 1.6, margin: 0, borderLeft: '2px solid rgba(137,168,178,0.4)', paddingLeft: 10 }}>{inq.detail}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Market Rate Calibration ── */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ marginBottom: 96 }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>— Market Rate Calibration</div>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 400, color: 'var(--c-ink)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 8 }}>
            List at the price that attracts serious inquiries.
          </h2>
          <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-3)', marginBottom: 32, lineHeight: 1.65, maxWidth: 560 }}>
            Before you set your asking price, see the current fair value range calculated from actual transaction data — not portal listings. Overpriced listings attract fewer qualified inquiries and take longer to close.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }} className="mkt-grid">
            <div>
              <div style={{ border: '1px solid var(--c-border)', borderRadius: 8, padding: '24px', background: 'var(--c-surface)', marginBottom: 20 }}>
                <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>Your listing · {MARKET_DATA.locality}</div>
                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontFamily: 'var(--font-instrument)', fontSize: 12, color: 'var(--c-ink-3)', display: 'block', marginBottom: 8 }}>Your asking price (₹/mo)</label>
                  <input
                    type="number" value={marketAsking} min={15000} max={60000} step={500}
                    onChange={e => setMarketAsking(Number(e.target.value))}
                    style={{ width: '100%', padding: '10px 14px', fontFamily: 'var(--font-jetbrains)', fontSize: 14, color: 'var(--c-ink)', background: 'var(--c-paper)', border: '1px solid var(--c-border)', borderRadius: 4, outline: 'none' }}
                    onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--c-teal)' }}
                    onBlur={e  => { (e.target as HTMLElement).style.borderColor = 'var(--c-border)' }}
                  />
                  <input type="range" min={15000} max={55000} step={500} value={marketAsking}
                    onChange={e => setMarketAsking(Number(e.target.value))}
                    style={{ width: '100%', marginTop: 10, accentColor: 'var(--c-teal)' } as React.CSSProperties}
                  />
                </div>
                <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', marginBottom: 6 }}>FAIR VALUE RANGE · {MARKET_DATA.config}</div>
                <div style={{ position: 'relative', height: 10, background: 'rgba(206,201,192,0.3)', borderRadius: 5, marginBottom: 8 }}>
                  {/* Fair value zone */}
                  <div style={{
                    position: 'absolute', top: 0, height: '100%',
                    left: `${(MARKET_DATA.fairLow - 15000) / (55000 - 15000) * 100}%`,
                    width: `${(MARKET_DATA.fairHigh - MARKET_DATA.fairLow) / (55000 - 15000) * 100}%`,
                    background: 'rgba(74,140,110,0.3)', borderRadius: 3,
                  }} />
                  {/* Asking price marker */}
                  <motion.div
                    animate={{ left: `${Math.max(0, Math.min(100, (marketAsking - 15000) / (55000 - 15000) * 100))}%` }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    style={{ position: 'absolute', top: -4, width: 18, height: 18, borderRadius: '50%', background: delta > 10 ? 'var(--c-warning)' : delta > 0 ? 'var(--c-teal)' : 'var(--c-success)', transform: 'translateX(-50%)', border: '2px solid white', boxShadow: '0 2px 6px rgba(0,0,0,0.15)' }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, fontFamily: 'var(--font-jetbrains)', color: 'var(--c-ink-3)' }}>
                  <span>₹{MARKET_DATA.fairLow.toLocaleString('en-IN')}</span>
                  <span style={{ color: 'var(--c-success)' }}>Fair value zone</span>
                  <span>₹{MARKET_DATA.fairHigh.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div>
              <div style={{ padding: '24px', border: '1px solid var(--c-border)', borderRadius: 8, background: 'var(--c-surface)' }}>
                <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>Pricing intelligence</div>
                <motion.div
                  key={Math.round(delta)}
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  style={{ marginBottom: 20, padding: '14px 16px', borderRadius: 6,
                    background: delta > 10 ? 'rgba(184,146,58,0.08)' : delta > 0 ? 'rgba(137,168,178,0.08)' : 'rgba(74,140,110,0.08)',
                    border: `1px solid ${delta > 10 ? 'rgba(184,146,58,0.3)' : delta > 0 ? 'rgba(137,168,178,0.3)' : 'rgba(74,140,110,0.3)'}`,
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 32, letterSpacing: '-0.03em', color: delta > 10 ? 'var(--c-warning)' : delta > 0 ? 'var(--c-teal)' : 'var(--c-success)', marginBottom: 4 }}>
                    {delta > 0 ? '+' : ''}{delta.toFixed(1)}%
                  </div>
                  <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 13, color: 'var(--c-ink-2)' }}>
                    {delta > 10 ? 'Significantly above fair value — expect fewer serious inquiries and longer time-to-close.'
                     : delta > 3 ? 'Slightly above fair value — still competitive, RentAI will note the gap to tenants.'
                     : delta > -3 ? 'Within fair value range — optimal for attracting qualified tenants quickly.'
                     : 'Below fair value — attract high interest; consider revising up.'}
                  </div>
                </motion.div>
                {[
                  { l: 'Your price', v: `₹${marketAsking.toLocaleString('en-IN')}/mo` },
                  { l: 'Fair value midpoint', v: `₹${Math.round((fv + fvHigh) / 2).toLocaleString('en-IN')}/mo` },
                  { l: 'Portal average', v: `₹${MARKET_DATA.portals.toLocaleString('en-IN')}/mo` },
                  { l: 'Projected time-to-close', v: delta > 10 ? '4–6 weeks' : delta > 3 ? '2–3 weeks' : '< 2 weeks' },
                ].map(({ l, v }) => (
                  <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 12, color: 'var(--c-ink-3)' }}>{l}</span>
                    <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 12, color: 'var(--c-ink)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Capabilities ── */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 96 }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 32 }}>— What you get</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }} className="caps-grid">
            {[
              { n: '01', t: 'Conversational listing', b: 'Describe your property. RentAI extracts structured data, calibrates against locality rates, and publishes. No form.' },
              { n: '02', t: 'Tenant quality score', b: 'Income verification, employment stability, rental history, risk composite — on every inquiry before you open it.' },
              { n: '03', t: 'Market rate calibration', b: 'Fair value range from actual transaction data. Know if your price attracts or repels serious tenants.' },
              { n: '04', t: 'Bias-free screening', b: 'Only signals predictive of reliable tenancy. Signals that create legal risk are excluded from the model by design.' },
              { n: '05', t: 'Response routing', b: 'Qualified inquiries first. Follow-up reminders automated. You receive a shortlist, not an inbox.' },
              { n: '06', t: 'One conversation', b: 'From description to published listing: a single voice or text conversation. Nothing more required from you.' },
            ].map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ borderColor: 'var(--c-teal)', y: -2 }}
                style={{ border: '1px solid var(--c-border)', padding: '24px 22px', background: 'var(--c-surface)', transition: 'border-color 150ms ease, transform 150ms ease' }}
              >
                <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 36, fontWeight: 300, color: 'rgba(229,225,218,0.9)', lineHeight: 1, marginBottom: 12 }}>{c.n}</div>
                <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 20, fontWeight: 400, color: 'var(--c-ink)', letterSpacing: '-0.02em', marginBottom: 8, lineHeight: 1.2 }}>{c.t}</h3>
                <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 13, color: 'var(--c-ink-2)', lineHeight: 1.7, margin: 0 }}>{c.b}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Waitlist */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
          <div style={{ background: 'var(--c-ink)', padding: '48px', borderRadius: 8, maxWidth: 640 }}>
            <h3 style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: 36, fontWeight: 400, color: 'var(--c-paper)', marginBottom: 12 }}>List your first property.</h3>
            <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-steel)', marginBottom: 32, lineHeight: 1.65 }}>One conversation. That&apos;s all it takes to get your property in front of qualified tenants.</p>
            <WaitlistForm source="for-landlords" />
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mkt-grid  { grid-template-columns: 1fr !important; }
          .caps-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 1024px) {
          .caps-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  )
}
