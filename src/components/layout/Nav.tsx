'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/technology',   label: 'Technology' },
  { href: '/for-tenants',  label: 'Tenants' },
  { href: '/for-landlords',label: 'Landlords' },
  { href: '/for-investors',label: 'Investors' },
]

/* Pages whose hero section has a dark (--c-ink) background.
   When the user hasn't scrolled yet, the transparent nav must use
   light text so it's readable against that dark surface.           */
const DARK_HERO_PATHS = [
  '/technology', '/for-tenants', '/for-landlords',
  '/for-investors', '/how-it-works', '/waitlist',
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    handler() // run on mount in case page is already scrolled
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  /* true = nav is floating over a dark section → use light palette */
  const light = DARK_HERO_PATHS.includes(pathname) && !scrolled

  const navBg     = scrolled ? 'rgba(241,240,232,0.96)' : 'transparent'
  const navBorder = scrolled ? '1px solid rgba(26,45,51,0.08)' : '1px solid transparent'

  /* Palette tokens */
  const logoColor  = light ? 'var(--c-paper)'                : 'var(--c-ink)'
  const linkColor  = light ? 'rgba(241,240,232,0.82)'        : 'var(--c-ink-2)'
  const linkHoverC = light ? 'var(--c-paper)'                : 'var(--c-ink)'
  const ctaColor   = light ? 'rgba(241,240,232,0.85)'        : 'var(--c-teal)'
  const ctaBorder  = light ? '1px solid rgba(241,240,232,0.35)' : '1px solid var(--c-teal)'
  const iconColor  = light ? 'var(--c-paper)'                : 'var(--c-ink)'

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 56, background: navBg, borderBottom: navBorder,
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'background 250ms ease, border-color 250ms ease, backdrop-filter 250ms ease',
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto', padding: '0 24px',
          height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* Logo */}
          <Link href="/" style={{
            fontFamily: 'var(--font-cormorant)', fontSize: 22, fontWeight: 500,
            color: logoColor, textDecoration: 'none', letterSpacing: '-0.5px',
            transition: 'color 250ms ease',
          }}>
            RentAI
          </Link>

          {/* Desktop links */}
          <div style={{ display: 'flex', gap: 32 }} className="nav-desktop-links">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className="nav-link"
                style={{
                  fontSize: 13, fontWeight: 400,
                  color: linkColor,
                  transition: 'color 150ms ease',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = linkHoverC }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = linkColor }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Early Access CTA */}
            <Link
              href="/waitlist"
              style={{
                fontSize: 13, fontWeight: 500,
                color: ctaColor,
                border: ctaBorder,
                padding: '7px 18px',
                textDecoration: 'none',
                letterSpacing: '-0.01em',
                transition: 'all 150ms ease',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.background = light ? 'rgba(241,240,232,0.15)' : 'var(--c-teal)'
                el.style.color = light ? 'var(--c-paper)' : '#fff'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.background = 'transparent'
                el.style.color = ctaColor
              }}
            >
              Early Access
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setOpen(true)}
              className="nav-hamburger"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: iconColor, padding: 4, display: 'none', transition: 'color 250ms ease' }}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 200,
          background: 'var(--c-paper)',
          display: 'flex', flexDirection: 'column', padding: 24,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 56 }}>
            <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: 22, fontWeight: 500, color: 'var(--c-ink)' }}>RentAI</span>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--c-ink)' }}>
              <X size={20} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {links.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
                fontSize: 36, fontFamily: 'var(--font-cormorant)', fontWeight: 400,
                color: 'var(--c-ink)', textDecoration: 'none', letterSpacing: '-0.02em',
              }}>
                {l.label}
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 'auto', paddingBottom: 24 }}>
            <Link href="/waitlist" onClick={() => setOpen(false)} style={{
              display: 'block', textAlign: 'center', padding: '14px',
              background: 'var(--c-ink)', color: 'var(--c-paper)',
              textDecoration: 'none', fontFamily: 'var(--font-instrument)',
              fontSize: 15, fontWeight: 500,
            }}>
              Early Access — Nov 2026
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop-links { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
        /* Override nav-link base color when its inline style is set —
           the ::after underline stays teal on both light and dark themes */
        nav a.nav-link::after { background: var(--c-teal); }
      `}</style>
    </>
  )
}
