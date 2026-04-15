'use client'
import { useState, useMemo } from 'react'

/* ── Investor Yield Intelligence Tool ──
   Real-time net-yield modelling with counterfactual scenario analysis.
   All calculations mirror the v2 skill spec:
     vacancy 8%, maintenance 1.5%, property tax 0.8%, agent fee ~1 month/yr
*/

type Scenario = 'base' | 'metro' | 'techpark' | 'oversupply'

const SCENARIOS: { id: Scenario; label: string; rentDelta: number; valueDelta: number; appxRate: number; note: string }[] = [
  { id: 'base',       label: 'Current trends',    rentDelta: 0,    valueDelta: 0,    appxRate: 4.0, note: 'Bangalore average appreciation, status quo market conditions.' },
  { id: 'metro',      label: 'Metro line nearby',  rentDelta: 5,    valueDelta: 8,    appxRate: 7.5, note: 'Transit infrastructure premium — historically 8–12% capital uplift in Bangalore corridors.' },
  { id: 'techpark',   label: 'Tech park opening',  rentDelta: 10,   valueDelta: 12,   appxRate: 6.8, note: 'Employment density increase — driven by Whitefield / Sarjapur corridor data.' },
  { id: 'oversupply', label: 'Supply surge',       rentDelta: -6,   valueDelta: -4,   appxRate: 1.5, note: 'Excess inventory scenario — rental compression with flat capital growth.' },
]

function fmt(n: number, decimals = 2) {
  return n.toFixed(decimals)
}

function fmtINR(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`
  if (n >= 100000)   return `₹${(n / 100000).toFixed(1)}L`
  return `₹${Math.round(n).toLocaleString('en-IN')}`
}

export default function YieldCalculator() {
  const [propLakhs,  setPropLakhs]  = useState(85)
  const [monthlyRent, setMonthlyRent] = useState(28000)
  const [vacancy,    setVacancy]    = useState(8)
  const [maint,      setMaint]      = useState(1.5)
  const [taxRate,    setTaxRate]    = useState(0.8)
  const [scenario,   setScenario]   = useState<Scenario>('base')

  const sc = SCENARIOS.find(s => s.id === scenario)!

  const calc = useMemo(() => {
    const propValue  = propLakhs * 100000
    const adjRent    = monthlyRent * (1 + sc.rentDelta / 100)
    const adjValue   = propValue  * (1 + sc.valueDelta / 100)

    const annualGross    = adjRent * 12
    const annualEffective = annualGross * (1 - vacancy / 100)
    const maintCost      = adjValue * (maint / 100)
    const taxCost        = adjValue * (taxRate / 100)
    const agentFee       = adjRent // 1 month rent / yr
    const netAnnual      = annualEffective - maintCost - taxCost - agentFee

    const grossYield = (annualGross / adjValue) * 100
    const netYield   = (netAnnual  / adjValue) * 100

    const years = 5
    const futureValue = adjValue * Math.pow(1 + sc.appxRate / 100, years)
    const totalReturn = ((futureValue - adjValue + netAnnual * years) / adjValue) * 100
    const capGain     = ((futureValue - adjValue) / adjValue) * 100

    return { adjRent, adjValue, annualGross, annualEffective, netAnnual, grossYield, netYield, futureValue, totalReturn, capGain, maintCost, taxCost, agentFee }
  }, [propLakhs, monthlyRent, vacancy, maint, taxRate, sc])

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '10px 14px',
    fontFamily: 'var(--font-jetbrains)', fontSize: 13,
    color: 'var(--c-ink)', background: 'var(--c-surface)',
    border: '1px solid var(--c-border)', borderRadius: 4,
    outline: 'none', transition: 'border-color 150ms ease',
  }

  const yieldCard = (label: string, value: string, sub: string, accent?: boolean) => (
    <div style={{
      flex: 1, minWidth: 140,
      padding: '20px 18px',
      border: accent ? '1px solid rgba(137,168,178,0.6)' : '1px solid var(--c-border)',
      borderRadius: 6,
      background: accent ? 'rgba(137,168,178,0.05)' : 'var(--c-surface)',
    }}>
      <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
        {label}
      </div>
      <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 32, fontWeight: 400, color: accent ? 'var(--c-teal)' : 'var(--c-ink)', letterSpacing: '-0.02em', lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)', marginTop: 6, lineHeight: 1.4 }}>
        {sub}
      </div>
    </div>
  )

  return (
    <div style={{
      border: '1px solid var(--c-border)', borderRadius: 8,
      background: 'var(--c-surface)', overflow: 'hidden',
      maxWidth: 800,
    }}>
      {/* Header */}
      <div style={{
        padding: '16px 24px',
        borderBottom: '1px solid var(--c-border)',
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--c-paper)',
      }}>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--c-teal)' }} />
        <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Yield Intelligence Tool
        </span>
        <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>
          Net yield · Capital appreciation · Scenario modelling
        </span>
      </div>

      <div style={{ padding: '24px' }}>

        {/* Inputs row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
          <div>
            <label style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: 8 }}>
              Property value (₹ Lakhs)
            </label>
            <input
              type="number" value={propLakhs} min={20} max={500}
              onChange={e => setPropLakhs(Number(e.target.value))}
              style={inputStyle}
              onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--c-teal)' }}
              onBlur={e  => { (e.target as HTMLElement).style.borderColor = 'var(--c-border)' }}
            />
            <input type="range" min={20} max={500} step={5} value={propLakhs}
              onChange={e => setPropLakhs(Number(e.target.value))}
              style={{ width: '100%', marginTop: 8, accentColor: 'var(--c-teal)' }}
            />
          </div>
          <div>
            <label style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: 8 }}>
              Monthly rent (₹)
            </label>
            <input
              type="number" value={monthlyRent} min={5000} max={200000} step={500}
              onChange={e => setMonthlyRent(Number(e.target.value))}
              style={inputStyle}
              onFocus={e => { (e.target as HTMLElement).style.borderColor = 'var(--c-teal)' }}
              onBlur={e  => { (e.target as HTMLElement).style.borderColor = 'var(--c-border)' }}
            />
            <input type="range" min={5000} max={150000} step={500} value={monthlyRent}
              onChange={e => setMonthlyRent(Number(e.target.value))}
              style={{ width: '100%', marginTop: 8, accentColor: 'var(--c-teal)' }}
            />
          </div>
        </div>

        {/* Assumption sliders */}
        <div style={{
          padding: '14px 16px', borderRadius: 4,
          border: '1px solid rgba(206,201,192,0.5)',
          background: 'rgba(241,240,232,0.5)',
          marginBottom: 20,
        }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
            Cost assumptions
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            {[
              { label: 'Vacancy rate', val: vacancy, set: setVacancy, min: 0, max: 25, step: 0.5, suffix: '%' },
              { label: 'Maintenance',  val: maint,   set: setMaint,   min: 0, max: 5,  step: 0.1, suffix: '%' },
              { label: 'Property tax', val: taxRate, set: setTaxRate,  min: 0, max: 3,  step: 0.1, suffix: '%' },
            ].map(f => (
              <div key={f.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-2)' }}>{f.label}</span>
                  <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-teal)' }}>{f.val}{f.suffix}</span>
                </div>
                <input type="range" min={f.min} max={f.max} step={f.step} value={f.val}
                  onChange={e => f.set(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--c-teal)' }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Scenario tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {SCENARIOS.map(s => (
            <button key={s.id} onClick={() => setScenario(s.id)}
              style={{
                padding: '7px 14px', fontSize: 11, fontWeight: 500,
                fontFamily: 'var(--font-instrument)',
                border: scenario === s.id ? '1px solid var(--c-teal)' : '1px solid var(--c-border)',
                background: scenario === s.id ? 'rgba(137,168,178,0.1)' : 'transparent',
                color: scenario === s.id ? 'var(--c-teal)' : 'var(--c-ink-2)',
                borderRadius: 4, cursor: 'pointer',
                transition: 'all 150ms ease',
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        {sc.id !== 'base' && (
          <div style={{
            fontSize: 11, fontFamily: 'var(--font-instrument)',
            color: 'var(--c-ink-3)', marginBottom: 18,
            padding: '10px 14px', borderLeft: '2px solid var(--c-teal)',
            background: 'rgba(137,168,178,0.05)', borderRadius: '0 4px 4px 0',
          }}>
            {sc.note}
            {' '}
            <span style={{ fontFamily: 'var(--font-jetbrains)', color: 'var(--c-teal)' }}>
              Rent adj: {sc.rentDelta > 0 ? '+' : ''}{sc.rentDelta}% · Value adj: {sc.valueDelta > 0 ? '+' : ''}{sc.valueDelta}% · Appx rate: {sc.appxRate}% p.a.
            </span>
          </div>
        )}

        {/* Output cards */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
          {yieldCard('Gross yield',     `${fmt(calc.grossYield)}%`,  `${fmtINR(calc.annualGross)} annual rent`)}
          {yieldCard('Net yield',       `${fmt(calc.netYield)}%`,    `After vacancy · maintenance · tax`,  true)}
          {yieldCard('5-yr total return', `${fmt(calc.totalReturn)}%`, `Capital gain: ${fmt(calc.capGain)}%`)}
          {yieldCard('Future value (5yr)', fmtINR(calc.futureValue),  `Adj. for ${sc.appxRate}% p.a. appreciation`)}
        </div>

        {/* Cost breakdown */}
        <div style={{
          borderTop: '1px solid var(--c-border)', paddingTop: 16,
        }}>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
            Annual cost breakdown
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {[
              { label: 'Effective rent',  val: fmtINR(calc.annualEffective) },
              { label: 'Maintenance',     val: fmtINR(calc.maintCost) },
              { label: 'Property tax',    val: fmtINR(calc.taxCost) },
              { label: 'Agent fee (est)', val: fmtINR(calc.agentFee) },
            ].map(row => (
              <div key={row.label} style={{ padding: '10px 12px', background: 'var(--c-paper)', borderRadius: 4 }}>
                <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 10, color: 'var(--c-ink-3)', marginBottom: 4 }}>{row.label}</div>
                <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 13, color: 'var(--c-ink)' }}>{row.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 10, color: 'var(--c-ink-3)', marginTop: 14, lineHeight: 1.6 }}>
          Projections are illustrative. Net yield uses standard assumptions (vacancy 8%, maintenance 1.5%, tax 0.8%). Actual returns depend on specific property, locality market conditions, and macro factors. RentAI calibrates these inputs from live transaction data post-launch.
        </p>
      </div>
    </div>
  )
}
