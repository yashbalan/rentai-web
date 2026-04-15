export default function SectionLabel({ children }: { children: string }) {
  return (
    <div style={{
      fontSize: 11,
      fontFamily: 'var(--font-jetbrains)',
      color: 'var(--c-ink-3)',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      marginBottom: 24,
    }}>
      — {children}
    </div>
  )
}
