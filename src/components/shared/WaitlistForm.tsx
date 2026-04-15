'use client'
import { useState } from 'react'

export default function WaitlistForm({ source = 'website' }: { source?: string }) {
  const [email, setEmail] = useState('')
  const [userType, setUserType] = useState<'tenant' | 'landlord' | 'investor' | ''>('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, userType: userType || 'unknown', source }),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setMsg(data.message || "You're in.")
      } else {
        setStatus('error')
        setMsg(data.error || 'Something went wrong')
      }
    } catch {
      setStatus('error')
      setMsg('Network error. Try again.')
    }
  }

  if (status === 'success') {
    return (
      <div style={{ padding: '24px 0' }}>
        <div style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 14, color: 'var(--c-teal)', marginBottom: 8 }}>
          ✓ {msg}
        </div>
        <div style={{ fontSize: 12, color: 'var(--c-ink-3)' }}>
          We&apos;ll reach out before the Bangalore launch.
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* User type */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {(['tenant', 'landlord', 'investor'] as const).map(t => (
          <button
            key={t}
            type="button"
            onClick={() => setUserType(t)}
            style={{
              padding: '6px 16px', fontSize: 12, cursor: 'pointer',
              fontFamily: 'var(--font-instrument)',
              background: userType === t ? 'rgba(137,168,178,0.12)' : 'transparent',
              border: userType === t ? '1px solid var(--c-teal)' : '1px solid var(--c-border)',
              color: userType === t ? 'var(--c-teal)' : 'var(--c-ink-2)',
              textTransform: 'capitalize',
              transition: 'all 150ms ease',
            }}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 0 }}>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          placeholder="your@email.com"
          style={{
            flex: 1, padding: '12px 16px', fontSize: 14,
            fontFamily: 'var(--font-instrument)',
            background: 'var(--c-surface)', color: 'var(--c-ink)',
            border: '1px solid var(--c-border)', borderRight: 'none',
            outline: 'none',
          }}
          onFocus={e => (e.target.style.borderColor = 'var(--c-teal)')}
          onBlur={e => (e.target.style.borderColor = 'var(--c-border)')}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-primary"
          style={{ whiteSpace: 'nowrap', borderRadius: 0, opacity: status === 'loading' ? 0.7 : 1 }}
        >
          {status === 'loading' ? '...' : 'Join Waitlist'}
        </button>
      </div>

      {status === 'error' && (
        <div style={{ fontSize: 12, color: '#c0392b', marginTop: 8 }}>{msg}</div>
      )}

      <div style={{ fontSize: 11, color: 'var(--c-ink-3)', marginTop: 12 }}>
        No spam. Your email is stored securely on our servers.
      </div>
    </form>
  )
}
