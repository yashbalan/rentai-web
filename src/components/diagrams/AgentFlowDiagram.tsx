'use client'
import { motion } from 'framer-motion'

/*
  ── Agent Flow Diagram — Four agents. One outcome. ──
  viewBox 700 × 420

  Layout:
    Orchestrator : x=250 y=135  w=200 h=72   (cx=350 cy=171)
    Agent α      : x=20  y=36   w=155 h=60   (right edge x=175, cy=66)
    Agent β      : x=20  y=264  w=155 h=60   (right edge x=175, cy=294)
    Agent γ      : x=525 y=36   w=155 h=60   (left  edge x=525, cy=66)
    Agent δ      : x=525 y=264  w=155 h=60   (left  edge x=525, cy=294)
    Memory       : x=190 y=362  w=320 h=50   (cx=350, top y=362)

  Connections — quadratic bezier, no inline text labels:
    Solid teal   = strategy dispatch  (Orch → Agent)
    Dashed steel = result signal      (Agent → Orch)

  Verified non-overlapping:
    α-dispatch midpoint y ≈ 76  |  α-return midpoint y ≈ 138  → 62px gap ✓
    β-dispatch midpoint y ≈ 253 |  β-return midpoint y ≈ 220  → 33px gap ✓
    (γ δ are horizontal mirrors — same separation)
*/

const AGENTS = [
  { key: 'α', x: 20,  y: 36,  note: 'Premium profile',   side: 'left'  },
  { key: 'β', x: 20,  y: 264, note: 'Flexible profile',  side: 'left'  },
  { key: 'γ', x: 525, y: 36,  note: 'Cautious profile',  side: 'right' },
  { key: 'δ', x: 525, y: 264, note: 'Urgency-led',        side: 'right' },
]

/* Quadratic bezier: M x1,y1 Q cx,cy x2,y2 */
const DISPATCH_PATHS = [
  'M250,148 Q215,52 175,52',    /* Orch → α  (curves upward)        */
  'M250,178 Q210,278 175,280',  /* Orch → β  (curves downward)      */
  'M450,148 Q485,52 525,52',   /* Orch → γ  (mirror of α)           */
  'M450,178 Q490,278 525,280', /* Orch → δ  (mirror of β)           */
]

const RETURN_PATHS = [
  'M175,76  Q215,158 250,162',  /* α → Orch  (midpoint y≈138, clear of dispatch) */
  'M175,304 Q210,192 250,192',  /* β → Orch  (midpoint y≈220, clear of dispatch) */
  'M525,76  Q485,158 450,162',  /* γ → Orch  (mirror of α)                       */
  'M525,304 Q490,192 450,192',  /* δ → Orch  (mirror of β)                       */
]

export default function AgentFlowDiagram() {
  return (
    <div style={{
      border: '1px solid rgba(206,201,192,0.6)',
      borderRadius: 10, padding: '20px 20px 16px',
      background: 'var(--c-surface)',
    }}>
      <div style={{
        fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.08em',
        textTransform: 'uppercase', color: 'var(--c-ink-3)', marginBottom: 16,
      }}>
        Multi-Agent Negotiation Architecture
      </div>

      <svg viewBox="0 0 700 420" style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}>
        <defs>
          {/* Solid arrowhead — dispatch */}
          <marker id="af-solid" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="var(--c-teal)" opacity="0.85" />
          </marker>
          {/* Dashed arrowhead — return signal */}
          <marker id="af-dash" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="rgba(179,200,207,0.7)" />
          </marker>
          {/* Memory arrowhead */}
          <marker id="af-mem" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgba(137,168,178,0.55)" />
          </marker>
        </defs>

        {/* ── Return paths (drawn first, below dispatch) ── */}
        {RETURN_PATHS.map((d, i) => (
          <motion.path key={`ret-${i}`} d={d}
            fill="none"
            stroke="rgba(179,200,207,0.55)" strokeWidth={1.2}
            strokeDasharray="5 3"
            markerEnd="url(#af-dash)"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.7 + i * 0.1 }}
          />
        ))}

        {/* ── Dispatch paths (drawn above return) ── */}
        {DISPATCH_PATHS.map((d, i) => (
          <motion.path key={`dis-${i}`} d={d}
            fill="none"
            stroke="var(--c-teal)" strokeWidth={1.4}
            markerEnd="url(#af-solid)"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.45 + i * 0.1 }}
          />
        ))}

        {/* ── Memory connections (vertical, offset) ── */}
        <motion.line x1={347} y1={207} x2={347} y2={362}
          stroke="rgba(137,168,178,0.5)" strokeWidth={1.3}
          markerEnd="url(#af-mem)"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 1.0 }}
        />
        <motion.line x1={353} y1={362} x2={353} y2={207}
          stroke="rgba(137,168,178,0.35)" strokeWidth={1.1} strokeDasharray="4 3"
          markerEnd="url(#af-mem)"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 1.05 }}
        />

        {/* ── Orchestrator box ── */}
        <motion.g initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.45, delay: 0.1 }}>
          <rect x={250} y={135} width={200} height={72} rx={6}
            fill="var(--c-ink)" stroke="var(--c-teal)" strokeWidth={1.5} />
          {/* Teal left accent */}
          <rect x={250} y={143} width={3} height={56} rx={1.5} fill="var(--c-teal)" opacity={0.9} />
          <text x={262} y={158} fontSize={9} fontFamily="monospace" fill="rgba(137,168,178,0.8)"
            style={{ letterSpacing: '0.1em' }}>
            ORCHESTRATOR
          </text>
          <text x={262} y={178} fontSize={16} fontFamily="var(--font-cormorant)" fill="var(--c-paper)"
            style={{ letterSpacing: '-0.01em' }}>
            Strategy Router
          </text>
          <text x={262} y={196} fontSize={9} fontFamily="var(--font-instrument)" fill="rgba(179,200,207,0.7)">
            Selects highest-yield trajectory
          </text>
        </motion.g>

        {/* ── Four agent boxes ── */}
        {AGENTS.map((a, i) => (
          <motion.g key={a.key}
            initial={{ opacity: 0, y: a.y < 150 ? -8 : 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.18 + i * 0.08 }}
          >
            <rect x={a.x} y={a.y} width={155} height={60} rx={5}
              fill="var(--c-surface)" stroke="rgba(179,200,207,0.6)" strokeWidth={1} />
            {/* Teal left accent on left-side agents, right accent on right */}
            {a.side === 'left'
              ? <rect x={a.x} y={a.y + 5} width={2.5} height={50} rx={1.25} fill="var(--c-teal)" opacity={0.7} />
              : <rect x={a.x + 152.5} y={a.y + 5} width={2.5} height={50} rx={1.25} fill="var(--c-teal)" opacity={0.7} />
            }
            <text
              x={a.side === 'left' ? a.x + 12 : a.x + 12}
              y={a.y + 19}
              fontSize={9} fontFamily="monospace" fill="var(--c-teal)"
              style={{ letterSpacing: '0.08em' }}
            >
              AGENT {a.key}
            </text>
            <text x={a.x + 12} y={a.y + 37}
              fontSize={12} fontFamily="var(--font-instrument)" fill="var(--c-ink)">
              Negotiation Sim
            </text>
            <text x={a.x + 12} y={a.y + 52}
              fontSize={9.5} fontFamily="var(--font-instrument)" fill="var(--c-ink-3)">
              {a.note}
            </text>
          </motion.g>
        ))}

        {/* ── Hierarchical Agent Memory box ── */}
        <motion.g initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.55 }}>
          <rect x={190} y={362} width={320} height={50} rx={5}
            fill="var(--c-surface)" stroke="rgba(137,168,178,0.7)" strokeWidth={1.4} />
          <rect x={190} y={370} width={3} height={34} rx={1.5} fill="var(--c-teal)" opacity={0.8} />
          <text x={202} y={382} fontSize={9} fontFamily="monospace" fill="var(--c-ink-3)"
            style={{ letterSpacing: '0.07em' }}>
            HIERARCHICAL AGENT MEMORY
          </text>
          <text x={202} y={400} fontSize={10.5} fontFamily="var(--font-instrument)" fill="var(--c-ink-2)">
            Episodic · Semantic · Working
          </text>
        </motion.g>

        {/* ── "World Model" context label — floats in centre gap ── */}
        <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.85 }}>
          <rect x={286} y={222} width={128} height={22} rx={3}
            fill="rgba(137,168,178,0.07)" stroke="rgba(137,168,178,0.25)" strokeWidth={0.75} />
          <text x={350} y={237} textAnchor="middle" fontSize={9} fontFamily="monospace"
            fill="rgba(137,168,178,0.8)" style={{ letterSpacing: '0.06em' }}>
            World-model market state
          </text>
        </motion.g>
      </svg>

      {/* ── Legend ── */}
      <div style={{
        marginTop: 14, paddingTop: 12,
        borderTop: '1px solid rgba(206,201,192,0.5)',
        display: 'flex', gap: 28, flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width={36} height={10}>
            <line x1={0} y1={5} x2={30} y2={5} stroke="var(--c-teal)" strokeWidth={1.4}
              markerEnd="url(#af-solid)" />
          </svg>
          <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', letterSpacing: '0.06em' }}>
            Strategy dispatch
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width={36} height={10}>
            <line x1={0} y1={5} x2={30} y2={5} stroke="rgba(179,200,207,0.7)" strokeWidth={1.2}
              strokeDasharray="5 3" markerEnd="url(#af-dash)" />
          </svg>
          <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', letterSpacing: '0.06em' }}>
            Simulation result
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width={36} height={10}>
            <line x1={0} y1={5} x2={30} y2={5} stroke="rgba(137,168,178,0.5)" strokeWidth={1.3}
              markerEnd="url(#af-mem)" />
          </svg>
          <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: 9, color: 'var(--c-ink-3)', letterSpacing: '0.06em' }}>
            Memory read/write
          </span>
        </div>
      </div>
    </div>
  )
}
