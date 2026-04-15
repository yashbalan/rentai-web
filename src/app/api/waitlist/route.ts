import { NextRequest, NextResponse } from 'next/server'

type SqliteError = Error & {
  code?: string
}

function isSqliteUniqueConstraint(error: unknown): error is SqliteError {
  return error instanceof Error && 'code' in error && error.code === 'SQLITE_CONSTRAINT_UNIQUE'
}

export async function POST(req: NextRequest) {
  try {
    const { email, userType = 'unknown', source = 'website' } = await req.json()

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Valid email required' }, { status: 400 })
    }

    const sanitised = email.trim().toLowerCase().slice(0, 254)
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'

    // Try SQLite (works locally, ephemeral on Vercel)
    try {
      const { getDb } = await import('@/lib/db')
      const dbInstance = await getDb()
      dbInstance.prepare(
        `INSERT INTO waitlist (email, user_type, source, ip) VALUES (?, ?, ?, ?)`
      ).run(sanitised, userType, source, ip)
    } catch (dbError: unknown) {
      if (!isSqliteUniqueConstraint(dbError)) {
        console.error('DB error:', dbError)
      }
    }

    // Forward to email (non-blocking)
    if (process.env.RESEND_API_KEY) {
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'RentAI <noreply@rentai.in>',
          to: ['yashbalan912005@gmail.com'],
          subject: `New Waitlist: ${sanitised}`,
          text: `Email: ${sanitised}\nType: ${userType}\nSource: ${source}\nTime: ${new Date().toISOString()}`,
        }),
      }).catch(() => {})
    }

    console.log('Waitlist signup:', sanitised, userType, new Date().toISOString())
    return NextResponse.json({ success: true, message: 'You are on the list.' })
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }
}

export async function GET(req: NextRequest) {
  const token = req.headers.get('x-admin-token')
  if (token !== process.env.ADMIN_TOKEN) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { getDb } = await import('@/lib/db')
    const dbInstance = await getDb()
    const rows = dbInstance.prepare('SELECT email, user_type, source, created_at FROM waitlist ORDER BY created_at DESC').all()
    return NextResponse.json({ count: rows.length, emails: rows })
  } catch {
    return NextResponse.json({ count: 0, emails: [], note: 'SQLite unavailable in this environment' })
  }
}
