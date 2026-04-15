export default function PropertySimulationGraphic() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 18,
      }}
    >
      <div
        style={{
          border: '1px solid var(--c-border)',
          borderRadius: 14,
          background: 'var(--c-white)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '14px 18px',
            borderBottom: '1px solid var(--c-border)',
            fontFamily: 'var(--font-jetbrains)',
            fontSize: 11,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--c-ink-3)',
          }}
        >
          Structural Profile
        </div>
        <div style={{ padding: '22px 18px 12px', display: 'flex', justifyContent: 'center' }}>
          <svg viewBox="0 0 220 220" style={{ width: '100%', maxWidth: 220, height: 'auto' }}>
            <polygon points="110,22 170,54 110,86 50,54" fill="#E5E1DA" stroke="#CEC9C0" />
            <polygon points="50,54 110,86 110,176 50,144" fill="#D7E4E8" stroke="#CEC9C0" />
            <polygon points="170,54 110,86 110,176 170,144" fill="#B3C8CF" stroke="#CEC9C0" />

            {Array.from({ length: 6 }, (_, index) => {
              const y = 98 + index * 13
              const highlight = index === 2
              return (
                <g key={index}>
                  <line x1="62" y1={y} x2="110" y2={y + 27} stroke="#CEC9C0" strokeWidth="0.9" />
                  <line x1="158" y1={y} x2="110" y2={y + 27} stroke="#CEC9C0" strokeWidth="0.9" />
                  {highlight && (
                    <>
                      <line x1="176" y1={y - 2} x2="202" y2={y - 8} stroke="#89A8B2" strokeWidth="1" />
                      <text x="206" y={y - 10} style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 8, fill: '#89A8B2' }}>
                        Floor 4
                      </text>
                    </>
                  )}
                </g>
              )
            })}
          </svg>
        </div>
        <div
          style={{
            padding: '0 18px 18px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            fontFamily: 'var(--font-jetbrains)',
            fontSize: 10,
            color: 'var(--c-ink-3)',
          }}
        >
          <span>1,050 sq ft</span>
          <span>SE-facing</span>
          <span>RCC frame</span>
        </div>
      </div>

      <div
        style={{
          border: '1px solid var(--c-border)',
          borderRadius: 14,
          background: 'var(--c-white)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '14px 18px',
            borderBottom: '1px solid var(--c-border)',
            fontFamily: 'var(--font-jetbrains)',
            fontSize: 11,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--c-ink-3)',
          }}
        >
          500m Ecosystem
        </div>
        <div style={{ padding: '18px 18px 8px', display: 'flex', justifyContent: 'center' }}>
          <svg viewBox="0 0 220 220" style={{ width: '100%', maxWidth: 220, height: 'auto' }}>
            {[80, 56, 32].map((radius, index) => (
              <circle
                key={radius}
                cx="110"
                cy="110"
                r={radius}
                fill="none"
                stroke="#CEC9C0"
                strokeWidth="1"
                strokeDasharray={index === 0 ? '4 4' : '3 3'}
              />
            ))}

            <circle cx="110" cy="110" r="8" fill="#89A8B2" />
            <circle cx="86" cy="84" r="6" fill="#B8923A" />
            <circle cx="138" cy="86" r="6" fill="#4A8C6E" />
            <circle cx="78" cy="136" r="6" fill="#B3C8CF" />
            <circle cx="148" cy="136" r="6" fill="#1A2D33" />

            <text x="69" y="74" style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 8, fill: '#6E8A92' }}>
              metro
            </text>
            <text x="144" y="78" style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 8, fill: '#6E8A92' }}>
              employer
            </text>
            <text x="51" y="150" style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 8, fill: '#6E8A92' }}>
              school
            </text>
            <text x="153" y="148" style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 8, fill: '#6E8A92' }}>
              market
            </text>
          </svg>
        </div>
        <div
          style={{
            padding: '0 18px 18px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 10,
          }}
        >
          {[
            ['Transit', '0.84'],
            ['Amenity', '0.72'],
            ['Demand', '0.88'],
          ].map(([label, value]) => (
            <div key={label} style={{ padding: '10px 12px', borderRadius: 10, background: 'var(--c-paper)' }}>
              <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 14, color: 'var(--c-ink)' }}>{value}</div>
              <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 11, color: 'var(--c-ink-3)' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
