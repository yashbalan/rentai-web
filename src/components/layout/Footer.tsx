'use client'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(26,45,51,0.08)', background: 'var(--c-paper)', padding: '64px 24px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 48, marginBottom: 56 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 22, fontWeight: 500, color: 'var(--c-ink)', marginBottom: 10, letterSpacing: '-0.5px' }}>RentAI</div>
            <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 13, color: 'var(--c-ink-3)', lineHeight: 1.7 }}>
              Property intelligence agent.<br />$650B market. One conversation.
            </div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', marginBottom: 18, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Product</div>
            {[['/', 'Home'], ['/how-it-works', 'How It Works'], ['/technology', 'Technology']].map(([href, label]) => (
              <div key={href} style={{ marginBottom: 12 }}>
                <Link href={href} className="nav-link" style={{ fontSize: 13 }}>{label}</Link>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', marginBottom: 18, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Audience</div>
            {[['/for-tenants', 'For Tenants'], ['/for-landlords', 'For Landlords'], ['/for-investors', 'For Investors']].map(([href, label]) => (
              <div key={href} style={{ marginBottom: 12 }}>
                <Link href={href} className="nav-link" style={{ fontSize: 13 }}>{label}</Link>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 10, color: 'var(--c-ink-3)', marginBottom: 18, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Launch</div>
            <Link
              href="/waitlist"
              className="btn-primary"
              style={{ padding: '10px 20px', fontSize: 13 }}
            >
              Join Waitlist →
            </Link>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(26,45,51,0.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ fontFamily: 'var(--font-instrument)', fontSize: 12, color: 'var(--c-ink-3)' }}>© 2025 RentAI. Hyderabad, India.</div>
          <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 11, color: 'var(--c-ink-3)' }}>Launching Bangalore · November 2026</div>
        </div>
      </div>
    </footer>
  )
}
