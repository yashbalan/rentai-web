'use client'
import { motion } from 'framer-motion'

/*
  ── Large Behavioural Model — Multi-Agent Architecture ──
  viewBox 600 × 320

  Layout (top → bottom):
    y=8–50   : Transaction Data box  (centered, x=185–415)
    y=68–116 : Inverse RL box        (centered, x=185–415)
    y=134    : ── DISTRIBUTION BUS ──  (horizontal, x=35–565)
    y=150–202: 4 Agent boxes         (equally spaced, cx=90,210,390,510)
    y=220    : ── COLLECTION BUS ──   (horizontal, x=35–565)
    y=240–292: Hierarchical Memory   (centered, x=175–425)

  Connections use right-angle bus lines — no long diagonals.
  Verified: every line endpoint sits on a box boundary or bus line.
*/

const AGT_W = 115, AGT_H = 52, AGT_Y = 150
/* Equal spacing: margin=35, 4×115 + 3×30 = 550, total=620 → cx spaced by 145 */
const CX   = [90, 235, 365, 510]   /* agent centres */
const BUS_D = 134   /* distribution bus y */
const BUS_C = 222   /* collection bus y   */
const ORCH  = 300   /* horizontal centre  */

const AGENTS = [
  { cx: CX[0], label: 'AGENT α', role: 'Anchor strategy' },
  { cx: CX[1], label: 'AGENT β', role: 'Concession map' },
  { cx: CX[2], label: 'AGENT γ', role: 'BATNA boundary' },
  { cx: CX[3], label: 'AGENT δ', role: 'Close signalling' },
]

export default function LBMDiagram() {
  const txData = { x: 185, y: 8,  w: 230, h: 42 }
  const invRL  = { x: 185, y: 68, w: 230, h: 48 }
  const memory = { x: 175, y: 240, w: 250, h: 52 }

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
        Large Behavioural Model — Multi-Agent Architecture
      </div>

      <svg viewBox="0 0 600 305" style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}>
        <defs>
          <marker id="lbm-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgba(110,138,146,0.65)" />
          </marker>
          <marker id="lbm-arr-sm" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
            <path d="M0,0 L5,2.5 L0,5 Z" fill="rgba(179,200,207,0.7)" />
          </marker>
        </defs>

        {/* ── Transaction Data ── */}
        <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.05 }}>
          <rect x={txData.x} y={txData.y} width={txData.w} height={txData.h} rx={4}
            fill="rgba(229,225,218,0.6)" stroke="rgba(206,201,192,0.7)" strokeWidth={1} />
          <text x={txData.x + txData.w / 2} y={txData.y + 15} textAnchor="middle"
            fontSize={9} fontFamily="monospace" fill="var(--c-ink-3)" style={{ letterSpacing: '0.06em' }}>
            TRANSACTION DATA
          </text>
          <text x={txData.x + txData.w / 2} y={txData.y + 30} textAnchor="middle"
            fontSize={8} fontFamily="sans-serif" fill="var(--c-ink-3)">
            rejection patterns · negotiation logs · outcomes
          </text>
        </motion.g>

        {/* txData → invRL (short vertical spine) */}
        <motion.line x1={ORCH} y1={50} x2={ORCH} y2={68}
          stroke="rgba(137,168,178,0.5)" strokeWidth={1.25} markerEnd="url(#lbm-arr)"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
        />

        {/* ── Inverse RL box ── */}
        <motion.g initial={{ opacity: 0, y: 5 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <rect x={invRL.x} y={invRL.y} width={invRL.w} height={invRL.h} rx={4}
            fill="var(--c-surface)" stroke="rgba(137,168,178,0.8)" strokeWidth={1.5} />
          <rect x={invRL.x} y={invRL.y + 4} width={3} height={invRL.h - 8} rx={1.5}
            fill="var(--c-teal)" opacity={0.9} />
          <text x={invRL.x + 12} y={invRL.y + 19}
            fontSize={9} fontFamily="monospace" fill="var(--c-ink-3)" style={{ letterSpacing: '0.06em' }}>
            INVERSE RL
          </text>
          <text x={invRL.x + 12} y={invRL.y + 35}
            fontSize={8} fontFamily="sans-serif" fill="var(--c-ink-2)">
            Learned decision policy from trajectories
          </text>
        </motion.g>

        {/* invRL → distribution bus (short vertical) */}
        <motion.line x1={ORCH} y1={116} x2={ORCH} y2={BUS_D}
          stroke="rgba(137,168,178,0.5)" strokeWidth={1.25} markerEnd="url(#lbm-arr)"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
        />

        {/* ── Distribution bus (horizontal) ── */}
        <motion.line
          x1={CX[0]} y1={BUS_D} x2={CX[CX.length - 1]} y2={BUS_D}
          stroke="rgba(137,168,178,0.35)" strokeWidth={1}
          initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.4 }}
          style={{ transformOrigin: `${ORCH}px ${BUS_D}px` }}
        />
        <motion.text x={CX[CX.length - 1] + 6} y={BUS_D + 3}
          fontSize={7.5} fontFamily="monospace" fill="rgba(137,168,178,0.6)"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 }}>
          policy distribution
        </motion.text>

        {/* Drops from bus to each agent */}
        {AGENTS.map((a, i) => (
          <motion.line key={`drop-${i}`}
            x1={a.cx} y1={BUS_D} x2={a.cx} y2={AGT_Y}
            stroke="rgba(179,200,207,0.55)" strokeWidth={1} markerEnd="url(#lbm-arr-sm)"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ delay: 0.42 + i * 0.07 }}
          />
        ))}

        {/* ── Agent boxes ── */}
        {AGENTS.map((a, i) => (
          <motion.g key={i}
            initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.48 + i * 0.08 }}
          >
            <rect x={a.cx - AGT_W / 2} y={AGT_Y} width={AGT_W} height={AGT_H} rx={4}
              fill="var(--c-surface)" stroke="rgba(179,200,207,0.65)" strokeWidth={1} />
            <text x={a.cx} y={AGT_Y + 20} textAnchor="middle"
              fontSize={9} fontFamily="monospace" fill="var(--c-teal)"
              style={{ letterSpacing: '0.05em' }}>
              {a.label}
            </text>
            <text x={a.cx} y={AGT_Y + 36} textAnchor="middle"
              fontSize={8} fontFamily="sans-serif" fill="var(--c-ink-3)">
              {a.role}
            </text>
          </motion.g>
        ))}

        {/* Rises from each agent to collection bus */}
        {AGENTS.map((a, i) => (
          <motion.line key={`rise-${i}`}
            x1={a.cx} y1={AGT_Y + AGT_H} x2={a.cx} y2={BUS_C}
            stroke="rgba(179,200,207,0.55)" strokeWidth={1} markerEnd="url(#lbm-arr-sm)"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ delay: 0.72 + i * 0.06 }}
          />
        ))}

        {/* ── Collection bus (horizontal) ── */}
        <motion.line
          x1={CX[0]} y1={BUS_C} x2={CX[CX.length - 1]} y2={BUS_C}
          stroke="rgba(137,168,178,0.35)" strokeWidth={1}
          initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.75, duration: 0.4 }}
          style={{ transformOrigin: `${ORCH}px ${BUS_C}px` }}
        />
        <motion.text x={CX[CX.length - 1] + 6} y={BUS_C + 3}
          fontSize={7.5} fontFamily="monospace" fill="rgba(137,168,178,0.6)"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.9 }}>
          behavioural signals
        </motion.text>

        {/* Collection bus → memory (short vertical) */}
        <motion.line x1={ORCH} y1={BUS_C} x2={ORCH} y2={240}
          stroke="rgba(137,168,178,0.5)" strokeWidth={1.25} markerEnd="url(#lbm-arr)"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.92 }}
        />

        {/* ── Hierarchical Agent Memory ── */}
        <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 1.0 }}>
          <rect x={memory.x} y={memory.y} width={memory.w} height={memory.h} rx={4}
            fill="var(--c-surface)" stroke="rgba(137,168,178,0.8)" strokeWidth={1.5} />
          <rect x={memory.x} y={memory.y + 4} width={3} height={memory.h - 8} rx={1.5}
            fill="var(--c-teal)" opacity={0.9} />
          <text x={memory.x + 12} y={memory.y + 19}
            fontSize={9} fontFamily="monospace" fill="var(--c-ink-3)" style={{ letterSpacing: '0.06em' }}>
            HIERARCHICAL AGENT MEMORY
          </text>
          <text x={memory.x + 12} y={memory.y + 35}
            fontSize={8} fontFamily="sans-serif" fill="var(--c-ink-2)">
            Episodic · Semantic · Working layers
          </text>
        </motion.g>
      </svg>

      <div style={{
        marginTop: 14, borderTop: '1px solid rgba(206,201,192,0.5)',
        paddingTop: 12, fontFamily: 'monospace', fontSize: 10,
        color: 'var(--c-ink-3)', lineHeight: 1.9,
      }}>
        {'Memory: Episodic (per-landlord history) · Semantic (locality behavioural priors) · Working (active negotiation context).'}
        <br />
        {'Output: flexibility_score, negotiation_range, bias_detection_vector, success_probability.'}
      </div>
    </div>
  )
}
