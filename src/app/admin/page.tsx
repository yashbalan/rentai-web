import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin — RentAI Waitlist',
  robots: 'noindex, nofollow',
}

type WaitlistRow = {
  id: number
  email: string
  user_type: string
  source: string
  ip: string
  created_at: string
}

async function getWaitlist(): Promise<{ rows: WaitlistRow[]; error: string | null }> {
  try {
    const { getDb } = await import('@/lib/db')
    const db = await getDb()
    const rows = db
      .prepare(
        `SELECT id, email, user_type, source, ip, created_at
         FROM waitlist
         ORDER BY created_at DESC`
      )
      .all() as WaitlistRow[]
    return { rows, error: null }
  } catch (e) {
    return {
      rows: [],
      error: e instanceof Error ? e.message : 'Database unavailable',
    }
  }
}

export default async function AdminPage() {
  const { rows, error } = await getWaitlist()

  const tenants = rows.filter(r => r.user_type === 'tenant').length
  const landlords = rows.filter(r => r.user_type === 'landlord').length
  const investors = rows.filter(r => r.user_type === 'investor').length
  const other = rows.length - tenants - landlords - investors

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--c-ink)',
      color: 'var(--c-paper)',
      fontFamily: 'var(--font-jetbrains, monospace)',
      padding: '48px 32px',
    }}>
      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <div style={{
          fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase',
          color: 'var(--c-teal)', marginBottom: 8,
        }}>
          RentAI — Internal
        </div>
        <h1 style={{
          fontFamily: 'var(--font-cormorant)', fontSize: 36, fontWeight: 400,
          color: 'var(--c-paper)', margin: 0,
        }}>
          Waitlist
        </h1>
        <div style={{ fontSize: 12, color: 'rgba(179,200,207,0.6)', marginTop: 6 }}>
          {rows.length} registrations · password-protected
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <div style={{
          background: 'rgba(255,100,80,0.08)', border: '1px solid rgba(255,100,80,0.3)',
          borderRadius: 6, padding: '12px 16px', marginBottom: 32,
          fontSize: 12, color: 'rgba(255,160,140,0.9)',
        }}>
          <strong>Database unavailable:</strong> {error}
          <br />
          <span style={{ opacity: 0.7 }}>
            On Vercel, SQLite is read-only. Check your Resend dashboard at resend.com for email captures.
          </span>
        </div>
      )}

      {/* Stat row */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 16, marginBottom: 40, maxWidth: 700,
      }}>
        {[
          { label: 'Total', value: rows.length, color: 'var(--c-teal)' },
          { label: 'Tenants', value: tenants, color: 'rgba(137,168,178,0.9)' },
          { label: 'Landlords', value: landlords, color: 'rgba(179,200,207,0.9)' },
          { label: 'Investors', value: investors + other, color: 'rgba(206,201,192,0.7)' },
        ].map(s => (
          <div key={s.label} style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(206,201,192,0.15)',
            borderRadius: 8, padding: '16px 20px',
          }}>
            <div style={{ fontSize: 28, fontWeight: 600, color: s.color, lineHeight: 1 }}>
              {s.value}
            </div>
            <div style={{ fontSize: 10, letterSpacing: '0.1em', color: 'rgba(179,200,207,0.5)', marginTop: 6, textTransform: 'uppercase' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      {rows.length === 0 && !error ? (
        <div style={{
          fontSize: 13, color: 'rgba(179,200,207,0.4)',
          border: '1px dashed rgba(206,201,192,0.15)', borderRadius: 8,
          padding: 40, textAlign: 'center',
        }}>
          No registrations yet.
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%', borderCollapse: 'collapse',
            fontSize: 12, minWidth: 640,
          }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(206,201,192,0.2)' }}>
                {['#', 'Email', 'Type', 'Source', 'IP', 'Registered'].map(h => (
                  <th key={h} style={{
                    textAlign: 'left', padding: '8px 16px',
                    fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase',
                    color: 'rgba(137,168,178,0.6)', fontWeight: 400,
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={row.id} style={{
                  borderBottom: '1px solid rgba(206,201,192,0.07)',
                  background: idx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                }}>
                  <td style={{ padding: '10px 16px', color: 'rgba(179,200,207,0.35)' }}>
                    {row.id}
                  </td>
                  <td style={{ padding: '10px 16px', color: 'var(--c-paper)' }}>
                    {row.email}
                  </td>
                  <td style={{ padding: '10px 16px' }}>
                    <span style={{
                      display: 'inline-block', padding: '2px 8px',
                      borderRadius: 3, fontSize: 9, letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      background: row.user_type === 'tenant'
                        ? 'rgba(137,168,178,0.15)'
                        : row.user_type === 'landlord'
                          ? 'rgba(206,201,192,0.12)'
                          : 'rgba(179,200,207,0.1)',
                      color: row.user_type === 'tenant'
                        ? 'rgba(137,168,178,0.9)'
                        : row.user_type === 'landlord'
                          ? 'rgba(206,201,192,0.8)'
                          : 'rgba(179,200,207,0.7)',
                    }}>
                      {row.user_type}
                    </span>
                  </td>
                  <td style={{ padding: '10px 16px', color: 'rgba(179,200,207,0.5)' }}>
                    {row.source}
                  </td>
                  <td style={{ padding: '10px 16px', color: 'rgba(179,200,207,0.3)', fontSize: 10 }}>
                    {row.ip}
                  </td>
                  <td style={{ padding: '10px 16px', color: 'rgba(179,200,207,0.5)', whiteSpace: 'nowrap' }}>
                    {new Date(row.created_at).toLocaleString('en-IN', {
                      day: '2-digit', month: 'short', year: 'numeric',
                      hour: '2-digit', minute: '2-digit',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer note */}
      <div style={{
        marginTop: 48, paddingTop: 20,
        borderTop: '1px solid rgba(206,201,192,0.1)',
        fontSize: 10, color: 'rgba(179,200,207,0.3)',
        letterSpacing: '0.06em',
      }}>
        LOCAL DATABASE · {rows.length} ROWS · PRODUCTION CAPTURES VIA RESEND → yashbalan912005@gmail.com
      </div>
    </div>
  )
}
