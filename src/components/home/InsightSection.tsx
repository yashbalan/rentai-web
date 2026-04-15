import ScrollReveal from '@/components/shared/ScrollReveal'

export default function InsightSection() {
  return (
    <section
      style={{
        background: 'var(--ink)',
        padding: '120px 0',
      }}
    >
      <div className="site-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '80px',
            alignItems: 'start',
          }}
        >
          {/* Pull quote */}
          <ScrollReveal>
            <blockquote
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(20px, 2.5vw, 28px)',
                fontStyle: 'italic',
                fontWeight: 300,
                color: 'var(--steel)',
                lineHeight: 1.6,
                borderLeft: '2px solid var(--teal)',
                paddingLeft: '24px',
                margin: 0,
              }}
            >
              &ldquo;I sat inside a rental negotiation in Delhi
              where everything was perfect.
              The tenant was ready to sign.
              Then the landlord asked for his full name,
              paused, and said:
              &lsquo;I don&rsquo;t think this will work.&rsquo;&rdquo;
            </blockquote>
          </ScrollReveal>

          {/* Explanation */}
          <ScrollReveal delay={0.15}>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                color: 'var(--blush)',
                lineHeight: 1.85,
                margin: 0,
              }}
            >
              That moment is the entire product.
              <br /><br />
              India&rsquo;s &#8377;650B property market doesn&rsquo;t fail
              because of missing listings.
              It fails because of invisible behaviour &mdash;
              bias, inherited belief, manufactured urgency.
              <br /><br />
              No platform has ever been built on that truth.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
