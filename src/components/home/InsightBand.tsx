'use client'
import { motion } from 'framer-motion'

export default function InsightBand() {
  return (
    <section style={{ background: 'var(--c-ink)', padding: '96px 24px' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-cormorant)', fontStyle: 'italic',
            fontSize: 'clamp(20px, 2.5vw, 27px)',
            color: 'var(--c-steel)', lineHeight: 1.6,
            marginBottom: 28, border: 'none', padding: 0,
          }}
        >
          &ldquo;I sat inside a rental negotiation in Delhi where everything was perfect.
          Budget, profile, timeline. The tenant was ready to sign.
          Then the landlord asked for his full name, paused, and said:
          &lsquo;I don&rsquo;t think this will work.&rsquo;
          The broker moved on immediately.&rdquo;
        </motion.blockquote>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            fontFamily: 'var(--font-instrument)', fontSize: 12,
            color: 'rgba(179,200,207,0.5)', letterSpacing: '0.04em',
          }}
        >
          — Founding observation, Delhi 2024
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{
            marginTop: 40,
            fontFamily: 'var(--font-instrument)', fontSize: 15,
            color: 'rgba(229,225,218,0.65)', lineHeight: 1.75, maxWidth: 560, margin: '40px auto 0',
          }}
        >
          India&apos;s $650B property market doesn&apos;t fail because of missing listings.
          It fails because of invisible behaviour — bias, inherited belief, manufactured urgency.
          No platform has ever been built on that truth. Until now.
        </motion.div>
      </div>
    </section>
  )
}
