'use client'

const rows = [
  { loc: 'Koramangala',    rent: '₹32–42k', yield: '3.8%', growth: '+11.2%', demand: '0.91', risk: 'Low' },
  { loc: 'Indiranagar',    rent: '₹28–38k', yield: '3.5%', growth: '+9.8%',  demand: '0.88', risk: 'Low' },
  { loc: 'Whitefield',     rent: '₹24–34k', yield: '4.2%', growth: '+14.1%', demand: '0.85', risk: 'Med' },
  { loc: 'Sarjapur',       rent: '₹20–30k', yield: '4.6%', growth: '+16.3%', demand: '0.79', risk: 'Med' },
  { loc: 'HSR Layout',     rent: '₹26–36k', yield: '3.9%', growth: '+10.5%', demand: '0.86', risk: 'Low' },
  { loc: 'Electronic City',rent: '₹16–24k', yield: '5.1%', growth: '+12.8%', demand: '0.72', risk: 'Med–High' },
]

export default function MicroMarketsTable() {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-instrument)', fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: '2px solid var(--c-border)' }}>
            {['Locality', 'Avg. Rent 2BHK', 'Gross Yield', 'YoY Growth', 'Demand Score', 'Risk'].map(h => (
              <th key={h} style={{
                textAlign: 'left', padding: '8px 16px 12px 0',
                fontFamily: 'var(--font-jetbrains)', fontSize: 9,
                color: 'var(--c-ink-3)', textTransform: 'uppercase',
                letterSpacing: '0.08em', fontWeight: 400,
              }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}
              style={{ borderBottom: '1px solid rgba(26,45,51,0.06)', transition: 'background 150ms ease', cursor: 'default' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-surface)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
            >
              <td style={{ padding: '14px 16px 14px 0', color: 'var(--c-ink)', fontWeight: 500 }}>{row.loc}</td>
              <td style={{ padding: '14px 16px 14px 0', fontFamily: 'var(--font-jetbrains)', fontSize: 12, color: 'var(--c-ink-2)' }}>{row.rent}</td>
              <td style={{ padding: '14px 16px 14px 0', fontFamily: 'var(--font-jetbrains)', fontSize: 12, color: 'var(--c-teal)' }}>{row.yield}</td>
              <td style={{ padding: '14px 16px 14px 0', fontFamily: 'var(--font-jetbrains)', fontSize: 12, color: 'var(--c-success)' }}>{row.growth}</td>
              <td style={{ padding: '14px 16px 14px 0', fontFamily: 'var(--font-jetbrains)', fontSize: 12, color: 'var(--c-ink-2)' }}>{row.demand}</td>
              <td style={{ padding: '14px 16px 14px 0', fontSize: 11 }}>
                <span style={{
                  padding: '3px 8px', borderRadius: 3,
                  background: row.risk === 'Low' ? 'rgba(74,140,110,0.1)' : row.risk === 'Med' ? 'rgba(184,146,58,0.1)' : 'rgba(180,80,60,0.1)',
                  color: row.risk === 'Low' ? 'var(--c-success)' : row.risk === 'Med' ? 'var(--c-warning)' : '#B44030',
                  fontFamily: 'var(--font-jetbrains)', fontSize: 10,
                }}>
                  {row.risk}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)', marginTop: 12 }}>
        Indicative figures. RentAI calibrates from live transaction data post-launch. Gross yield = annual rent / market value. Demand score: 0–1 composite.
      </p>
    </div>
  )
}
