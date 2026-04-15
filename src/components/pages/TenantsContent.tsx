'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WaitlistForm from '@/components/shared/WaitlistForm'

/* ── Sample properties to cycle through ── */
const PROPERTIES = [
  {
    name: '2BHK · Koramangala 5th Block',
    size: '1,050 sqft · Floor 4 · SE-facing',
    listed: '₹27,500/mo',
    fairLow: '₹24,200', fairHigh: '₹25,800',
    delta: +13,
    demand: 0.88,
    landlord: { id: 'P-KOR-041', flex: 0.78, range: '9–13%', response: '~9.2 hrs', transactions: 17 },
    offer: '₹24,800',
    tags: ['Parking', 'High flexibility', 'Metro: 220m'],
  },
  {
    name: '2BHK · Indiranagar 12th Main',
    size: '980 sqft · Floor 2 · NW-facing',
    listed: '₹32,000/mo',
    fairLow: '₹28,400', fairHigh: '₹30,100',
    delta: +9,
    demand: 0.82,
    landlord: { id: 'P-IND-019', flex: 0.62, range: '6–9%', response: '~14.5 hrs', transactions: 9 },
    offer: '₹29,200',
    tags: ['Gym', 'Moderate flexibility', 'Café: 50m'],
  },
  {
    name: '3BHK · HSR Layout Sector 2',
    size: '1,380 sqft · Floor 7 · NE-facing',
    listed: '₹38,500/mo',
    fairLow: '₹36,800', fairHigh: '₹38,200',
    delta: +1,
    demand: 0.75,
    landlord: { id: 'P-HSR-007', flex: 0.91, range: '1–4%', response: '~4.1 hrs', transactions: 31 },
    offer: '₹37,000',
    tags: ['Power backup', 'Very high flex', 'Schools: 2 nearby'],
  },
]

const LANGUAGES = [
  { name: 'Hindi',     native: 'हिन्दी' },
  { name: 'Tamil',     native: 'தமிழ்' },
  { name: 'Telugu',    native: 'తెలుగు' },
  { name: 'Kannada',   native: 'ಕನ್ನಡ' },
  { name: 'Marathi',   native: 'मराठी' },
  { name: 'Bengali',   native: 'বাংলা' },
  { name: 'Malayalam', native: 'മലയാളം' },
  { name: 'Gujarati',  native: 'ગુજરાતી' },
  { name: 'Punjabi',   native: 'ਪੰਜਾਬੀ' },
  { name: 'Odia',      native: 'ଓଡ଼ିଆ' },
]

function BarAnim({ pct, color = 'var(--c-teal)' }: { pct: number; color?: string }) {
  return (
    <div style={{ height: 4, background: 'rgba(206,201,192,0.4)', borderRadius: 2, overflow: 'hidden', flex: 1 }}>
      <motion.div
        key={pct}
        initial={{ width: 0 }} animate={{ width: `${pct}%` }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{ height: '100%', background: color, borderRadius: 2 }}
      />
    </div>
  )
}

export default function TenantsContent() {
  const [activeProp, setActiveProp] = useState(0)
  const [activeLang, setActiveLang] = useState<number | null>(null)
  const p = PROPERTIES[activeProp]

  return (
    <div style={{ background: 'var(--c-paper)', minHeight: '100vh' }}>

      {/* Dark hero */}
      <div style={{ background: 'var(--c-ink)', padding: '140px 24px 96px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'rgba(137,168,178,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24 }}>— For Tenants</div>
            <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(44px, 6.5vw, 80px)', fontWeight: 400, color: 'var(--c-paper)', letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 24, maxWidth: 640 }}>
              Walk in knowing more<br />than the broker.
            </h1>
            <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 17, color: 'var(--c-steel)', lineHeight: 1.65, maxWidth: 500 }}>
              Full intelligence on every property before you make contact.
              Fair value, landlord profile, negotiation strategy — in one conversation.
            </p>
          </motion.div>

          {/* Hero stat strip */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            style={{ display: 'flex', gap: 40, marginTop: 48, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 32, flexWrap: 'wrap' }}>
            {[
              { n: '₹2,300', l: 'avg monthly savings on rent' },
              { n: '84%',    l: 'negotiation success rate' },
              { n: '48h',    l: 'avg time to signed agreement' },
            ].map(({ n, l }) => (
              <div key={l}>
                <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 32, color: 'var(--c-teal)', letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 4 }}>{n}</div>
                <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-steel)' }}>{l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px' }}>

        {/* ── Property Intelligence Demo ── */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ marginBottom: 96 }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>— Fair Value Intelligence</div>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 400, color: 'var(--c-ink)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 8 }}>
            Know before you knock.
          </h2>
          <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-3)', marginBottom: 32, lineHeight: 1.65, maxWidth: 560 }}>
            Every listing is benchmarked against actual transaction data. You see the overcharge percentage before you make contact.
          </p>

          {/* Property selector */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 28, flexWrap: 'wrap' }}>
            {PROPERTIES.map((pr, i) => (
              <button key={i} onClick={() => setActiveProp(i)} style={{
                padding: '8px 16px', fontSize: 12,
                fontFamily: 'var(--font-instrument)',
                border: activeProp === i ? '1px solid var(--c-teal)' : '1px solid var(--c-border)',
                background: activeProp === i ? 'rgba(137,168,178,0.1)' : 'transparent',
                color: activeProp === i ? 'var(--c-teal)' : 'var(--c-ink-2)',
                borderRadius: 4, cursor: 'pointer', transition: 'all 150ms ease',
              }}>
                {pr.name.split(' · ')[0]} · {pr.name.split(' · ')[1]}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={activeProp}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}
              className="prop-demo-grid"
            >
              {/* Left: property card */}
              <div style={{ border: '1px solid var(--c-border)', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ background: 'var(--c-ink)', padding: '20px 22px' }}>
                  <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, fontWeight: 500, color: 'var(--c-paper)', marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-steel)' }}>{p.size}</div>
                </div>
                <div style={{ padding: '20px 22px', background: 'var(--c-surface)' }}>
                  {/* Fair value comparison */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                      <div>
                        <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 10, color: 'var(--c-ink-3)', marginBottom: 2 }}>Listed price</div>
                        <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 22, color: 'var(--c-ink)', letterSpacing: '-0.02em' }}>{p.listed}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 10, color: 'var(--c-ink-3)', marginBottom: 2 }}>Fair value</div>
                        <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 22, color: 'var(--c-success)', letterSpacing: '-0.02em' }}>{p.fairLow}–{p.fairHigh}</div>
                      </div>
                    </div>
                    {/* Deviation bar */}
                    <div style={{ position: 'relative', height: 8, background: 'rgba(74,140,110,0.15)', borderRadius: 4, overflow: 'hidden', marginBottom: 6 }}>
                      <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '100%', background: 'rgba(74,140,110,0.2)', borderRadius: 4 }} />
                      <motion.div
                        key={activeProp}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100 / (1 + p.delta / 100) * 100, 100)}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        style={{ position: 'absolute', left: 0, top: 0, height: '100%', background: 'var(--c-success)', borderRadius: 4 }}
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-success)' }}>Fair value range</span>
                      <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: p.delta > 8 ? 'var(--c-warning)' : 'var(--c-ink-3)' }}>
                        +{p.delta}% overpriced
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                    {p.tags.map(tag => (
                      <span key={tag} style={{ padding: '3px 8px', background: 'rgba(137,168,178,0.1)', border: '1px solid rgba(137,168,178,0.3)', borderRadius: 3, fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-teal)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Demand */}
                  <div style={{ marginBottom: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>Demand score</span>
                      <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink)' }}>{p.demand}</span>
                    </div>
                    <BarAnim pct={p.demand * 100} />
                  </div>
                </div>
              </div>

              {/* Right: landlord profile */}
              <div style={{ border: '1px solid rgba(137,168,178,0.4)', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ background: 'rgba(137,168,178,0.08)', padding: '20px 22px', borderBottom: '1px solid rgba(137,168,178,0.2)' }}>
                  <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-teal)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Landlord Profile · {p.landlord.id}</div>
                  <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 12, color: 'var(--c-ink-3)' }}>Generated before your first inquiry</div>
                </div>
                <div style={{ padding: '20px 22px', background: 'var(--c-surface)' }}>
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>Flexibility score</span>
                      <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-teal)' }}>{p.landlord.flex}</span>
                    </div>
                    <BarAnim pct={p.landlord.flex * 100} />
                  </div>
                  {[
                    { l: 'Negotiation range',     v: p.landlord.range + ' below ask' },
                    { l: 'Avg. response time',    v: p.landlord.response },
                    { l: 'Historical transactions', v: `${p.landlord.transactions} recorded` },
                  ].map(({ l, v }) => (
                    <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                      <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>{l}</span>
                      <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink)' }}>{v}</span>
                    </div>
                  ))}

                  <div style={{ borderTop: '1px solid rgba(206,201,192,0.5)', paddingTop: 16, marginTop: 6 }}>
                    <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)', marginBottom: 6 }}>Recommended opening offer</div>
                    <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 28, color: 'var(--c-ink)', letterSpacing: '-0.03em', marginBottom: 6 }}>{p.offer}</div>
                    <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-success)' }}>
                      Saves ₹{((parseInt(p.listed.replace(/[₹,/mo]/g, '')) - parseInt(p.offer.replace(/[₹,]/g, '')))).toLocaleString('en-IN')}/mo vs listed
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* ── Language grid ── */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ marginBottom: 96 }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>— 10 Indian Languages</div>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 400, color: 'var(--c-ink)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 8 }}>
            Intent in your language.
          </h2>
          <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-ink-3)', marginBottom: 32, lineHeight: 1.65, maxWidth: 520 }}>
            Describe what you need in Hindi, Tamil, Telugu, Kannada, or any of 10 supported Indian languages. No translation. No lost nuance. Powered by Sarvam Saaras v3.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }} className="lang-grid">
            {LANGUAGES.map((lang, i) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                whileHover={{ y: -3, borderColor: 'var(--c-teal)' }}
                onClick={() => setActiveLang(activeLang === i ? null : i)}
                style={{
                  border: activeLang === i ? '1px solid var(--c-teal)' : '1px solid var(--c-border)',
                  borderRadius: 6, padding: '14px 12px', textAlign: 'center', cursor: 'pointer',
                  background: activeLang === i ? 'rgba(137,168,178,0.07)' : 'var(--c-surface)',
                  transition: 'border-color 150ms ease, background 150ms ease',
                }}
              >
                <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 20, color: 'var(--c-ink)', marginBottom: 4, letterSpacing: '-0.01em' }}>{lang.native}</div>
                <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{lang.name}</div>
              </motion.div>
            ))}
          </div>
          <div style={{ marginTop: 14, fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)' }}>
            Engine: Sarvam Saaras v3 · ~19.3% WER (IndicVoices benchmark) · Native code-switching support
          </div>
        </motion.div>

        {/* ── Capabilities ── */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 96 }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 32 }}>— What you get</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }} className="caps-grid">
            {[
              { n: '01', t: 'Fair value analysis', b: 'Exact deviation from locality benchmark — from actual transaction data, not asking prices.' },
              { n: '02', t: 'Landlord behavioural profile', b: 'Flexibility score, response patterns, historical negotiation range — before first contact.' },
              { n: '03', t: 'Autonomous negotiation', b: 'RentAI handles the entire negotiation. You receive a final agreed price.' },
              { n: '04', t: 'Property simulation', b: '500m ecosystem analysis: transit, amenities, infrastructure pipeline, projected rental dynamics.' },
              { n: '05', t: 'Intent in your language', b: '10 Indian languages, code-switching, dialectal nuance — parsed natively.' },
              { n: '06', t: '48-hour deal closure', b: 'From first query to signed agreement. Median time without RentAI: 3–6 weeks.' },
            ].map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ borderColor: 'var(--c-teal)', y: -2 }}
                style={{
                  border: '1px solid var(--c-border)', padding: '24px 22px',
                  background: 'var(--c-surface)', transition: 'border-color 150ms ease, transform 150ms ease',
                }}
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
            <h3 style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: 36, fontWeight: 400, color: 'var(--c-paper)', marginBottom: 12, letterSpacing: '-0.02em' }}>Be among the first.</h3>
            <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 15, color: 'var(--c-steel)', marginBottom: 32, lineHeight: 1.65 }}>Launching Bangalore, November 2026. Early access for the first hundred users.</p>
            <WaitlistForm source="for-tenants" />
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .prop-demo-grid { grid-template-columns: 1fr !important; }
          .lang-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .caps-grid  { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 1024px) {
          .caps-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  )
}
