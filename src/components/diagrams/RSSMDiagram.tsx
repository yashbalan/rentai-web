'use client'
import { motion } from 'framer-motion'

/*
  ── Recurrent State-Space Model — World Model Architecture ──
  Layout  (viewBox 720 × 300):
    Col 1  x=20–215   : Observation  (top)  + Encoder  (bottom)
    Col 2  x=275–480  : GRU Sequence Model  (top)  + Dynamics Predictor  (bottom)
    Col 3  x=540–695  : Decoder

  All arrow endpoints are verified against box boundaries.
  Floating labels sit in confirmed-empty zones.
*/

interface Box { x: number; y: number; w: number; h: number; title: string; sub: string; sub2?: string; accent?: boolean }

const W1 = 195, W2 = 205, W3 = 155
const BOXES: Box[] = [
  { x: 20,  y: 22,  w: W1, h: 50, title: 'xₜ  —  Observation',           sub: 'locality · price · infrastructure',     accent: false },
  { x: 20,  y: 148, w: W1, h: 60, title: 'Encoder  q_φ',                  sub: 'q_φ(zₜ | hₜ , xₜ)',                    accent: true  },
  { x: 275, y: 68,  w: W2, h: 60, title: 'Sequence Model  (GRU)',         sub: 'hₜ = f_θ(h_{t-1}, z_{t-1})',           sub2: 'action a_{t-1}  →  deterministic state', accent: true  },
  { x: 275, y: 185, w: W2, h: 60, title: 'Dynamics Predictor',            sub: 'p_φ(ẑₜ | hₜ)  —  imagination rollout', accent: false },
  { x: 540, y: 105, w: W3, h: 60, title: 'Decoder',                       sub: 'p(xₜ | zₜ , hₜ)',                      accent: false },
]

/* [x1,y1 → x2,y2] — all verified clear of box boundaries */
const ARROWS: [number,number,number,number][] = [
  [117, 72,  117, 148],   // obs bottom-center → encoder top-center
  [215, 178, 275, 98 ],   // encoder right-mid → GRU left-mid
  [117, 208, 275, 215],   // encoder right → dynamics left (z_t path)
  [480, 98,  540, 135],   // GRU right-mid → decoder left-mid
  [377, 128, 377, 185],   // GRU bottom-center → dynamics top-center
]

export default function RSSMDiagram() {
  return (
    <div style={{
      border: '1px solid rgba(206,201,192,0.6)',
      borderRadius: 10, padding: 24,
      background: 'var(--c-surface)',
    }}>
      <div style={{
        fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.08em',
        textTransform: 'uppercase', color: 'var(--c-ink-3)', marginBottom: 20,
      }}>
        Recurrent State-Space Model — World Model Architecture
      </div>

      <svg viewBox="0 0 720 300" style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}>
        <defs>
          <marker id="rssm-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgba(110,138,146,0.65)" />
          </marker>
        </defs>

        {/* Arrows — drawn before boxes so boxes render on top */}
        {ARROWS.map(([x1,y1,x2,y2], i) => (
          <motion.line key={i}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="rgba(137,168,178,0.45)" strokeWidth={1.25}
            markerEnd="url(#rssm-arr)"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.09 }}
          />
        ))}

        {/* Boxes */}
        {BOXES.map((b, i) => (
          <motion.g key={i}
            initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.11 }}
          >
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={4}
              fill="var(--c-surface)"
              stroke={b.accent ? 'rgba(137,168,178,0.8)' : 'rgba(206,201,192,0.6)'}
              strokeWidth={b.accent ? 1.5 : 1}
            />
            {b.accent && (
              <rect x={b.x} y={b.y + 5} width={3} height={b.h - 10} rx={1.5}
                fill="var(--c-teal)" opacity={0.85} />
            )}
            {/* title */}
            <text
              x={b.x + (b.accent ? 12 : b.w / 2)}
              y={b.y + 19}
              textAnchor={b.accent ? 'start' : 'middle'}
              fontSize={9} fontFamily="monospace"
              fill="var(--c-ink-3)"
              style={{ letterSpacing: '0.05em' }}
            >
              {b.title}
            </text>
            {/* sub line 1 */}
            <text
              x={b.x + (b.accent ? 12 : b.w / 2)}
              y={b.y + 35}
              textAnchor={b.accent ? 'start' : 'middle'}
              fontSize={8} fontFamily="sans-serif"
              fill="var(--c-ink-2)"
            >
              {b.sub}
            </text>
            {/* sub line 2 (GRU only) */}
            {b.sub2 && (
              <text
                x={b.x + 12} y={b.y + 50}
                textAnchor="start"
                fontSize={7.5} fontFamily="sans-serif"
                fill="var(--c-ink-3)"
              >
                {b.sub2}
              </text>
            )}
          </motion.g>
        ))}

        {/* ── State annotations — placed in confirmed clear zones ── */}

        {/* h_t label: sits at y=52, between obs (bottom y=72) and GRU (x starts 275).
            Zone: x=235–535, y=22–68 — no box, no arrow in this band.            */}
        <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.0 }}>
          <rect x={276} y={34} width={118} height={22} rx={3}
            fill="rgba(137,168,178,0.07)" stroke="rgba(137,168,178,0.3)" strokeWidth={0.75} />
          <text x={285} y={48} fontSize={8} fontFamily="monospace" fill="var(--c-teal)"
            style={{ letterSpacing: '0.04em' }}>
            hₜ — deterministic state
          </text>
        </motion.g>

        {/* z_t label: sits at y=255–277, below dynamics (bottom y=245).
            Zone: x=20–215, y=252–280 — encoder ends at y=208, clear below.       */}
        <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.12 }}>
          <rect x={20} y={255} width={152} height={22} rx={3}
            fill="rgba(137,168,178,0.07)" stroke="rgba(137,168,178,0.3)" strokeWidth={0.75} />
          <text x={29} y={269} fontSize={8} fontFamily="monospace" fill="var(--c-teal)"
            style={{ letterSpacing: '0.04em' }}>
            zₜ — 32×32 stochastic
          </text>
        </motion.g>

        {/* imagination annotation next to dynamics predictor */}
        <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 }}>
          <text x={495} y={200} fontSize={7.5} fontFamily="monospace"
            fill="var(--c-ink-3)" style={{ letterSpacing: '0.04em' }}>
            latent
          </text>
          <text x={495} y={212} fontSize={7.5} fontFamily="monospace"
            fill="var(--c-ink-3)" style={{ letterSpacing: '0.04em' }}>
            rollout
          </text>
        </motion.g>

        {/* Curved imagination path: dynamics → decoder (dashed) */}
        <motion.path
          d="M 480 215 C 520 215 520 165 540 165"
          stroke="rgba(137,168,178,0.3)" strokeWidth={1} fill="none"
          strokeDasharray="4 3" markerEnd="url(#rssm-arr)"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.95 }}
        />
      </svg>

      <div style={{
        marginTop: 14, borderTop: '1px solid rgba(206,201,192,0.5)',
        paddingTop: 12, fontFamily: 'monospace', fontSize: 10,
        color: 'var(--c-ink-3)', lineHeight: 1.9,
      }}>
        {'𝓛 = 𝔼[log p(xₜ|zₜ,hₜ)] − β·KL[q(zₜ|hₜ,xₜ) ∥ p(zₜ|hₜ)]'}
        <br />
        {'Applied: xₜ encodes locality price vectors + infrastructure proximity. Counterfactual rollouts in latent space — no real-world interaction required.'}
      </div>
    </div>
  )
}
