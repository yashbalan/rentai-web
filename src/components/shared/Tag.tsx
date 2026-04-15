import { ReactNode } from 'react'

interface TagProps {
  children: ReactNode
  dark?: boolean
}

export default function Tag({ children, dark = false }: TagProps) {
  return (
    <span
      style={{
        display: 'inline-block',
        fontFamily: 'var(--font-body)',
        fontSize: '11px',
        fontWeight: 500,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        padding: '5px 12px',
        borderRadius: '3px',
        background: dark ? 'rgba(255,255,255,0.08)' : 'var(--blush)',
        color: dark ? 'var(--steel)' : 'var(--ink-muted)',
        border: dark ? '1px solid rgba(255,255,255,0.1)' : '1px solid var(--border)',
      }}
    >
      {children}
    </span>
  )
}
