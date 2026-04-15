'use client'
import { motion } from 'framer-motion'

interface Node {
  id: string; x: number; y: number; w: number; h: number
  title: string; subs: string[]; accent: boolean
}

const NODES: Node[] = [
  { id: 'input',  x: 20,  y: 90,  w: 130, h: 110, title: 'INPUT',             subs: ['Voice / Text', '10 languages', 'Intent query'], accent: false },
  { id: 'nlp',   x: 215, y: 30,  w: 155, h: 62,  title: 'NLP INTENT',        subs: ['Cross-lingual parsing', '~140 ms latency'],     accent: true  },
  { id: 'world', x: 215, y: 120, w: 155, h: 62,  title: 'WORLD MODEL',       subs: ['RSSM / GRU latent', 'Market simulation'],        accent: true  },
  { id: 'lbm',   x: 215, y: 210, w: 155, h: 62,  title: 'BEHAVIOURAL MODEL', subs: ['Inverse RL', 'Agent ensemble'],                  accent: true  },
  { id: 'out',   x: 430, y: 50,  w: 145, h: 250, title: 'INTELLIGENCE',      subs: ['Fair value analysis', 'Behavioural profile', 'Property simulation', 'Negotiation strategy'], accent: false },
]

const EDGES = [
  { x1: 150, y1: 145, x2: 215, y2: 61  },
  { x1: 150, y1: 145, x2: 215, y2: 151 },
  { x1: 150, y1: 145, x2: 215, y2: 241 },
  { x1: 370, y1: 61,  x2: 430, y2: 140 },
  { x1: 370, y1: 151, x2: 430, y2: 170 },
  { x1: 370, y1: 241, x2: 430, y2: 200 },
]

export default function SystemArchDiagram() {
  return (
    <svg viewBox="0 0 595 320"
      style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
      aria-label="RentAI system architecture">
      <defs>
        <marker id="sa-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="rgba(137,168,178,0.6)" />
        </marker>
      </defs>

      {EDGES.map((e, i) => (
        <motion.line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
          stroke="rgba(137,168,178,0.38)" strokeWidth={1.5} markerEnd="url(#sa-arr)"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.5 + i * 0.07 }}
        />
      ))}

      {NODES.map((n, i) => (
        <motion.g key={n.id}
          initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.48, delay: i * 0.1 }}>
          <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={5}
            fill="var(--c-surface)"
            stroke={n.accent ? 'rgba(137,168,178,0.75)' : 'rgba(206,201,192,0.65)'}
            strokeWidth={n.accent ? 1.5 : 1}
          />
          {n.accent && (
            <rect x={n.x} y={n.y + 5} width={3} height={n.h - 10} rx={1.5}
              fill="var(--c-teal)" opacity={0.85} />
          )}
          <text x={n.accent ? n.x + 13 : n.x + n.w / 2} y={n.y + 20}
            textAnchor={n.accent ? 'start' : 'middle'}
            fontSize={9} fontFamily="monospace" fill="var(--c-ink-3)"
            style={{ letterSpacing: '0.06em' }}>
            {n.title}
          </text>
          {n.subs.map((s, si) => (
            <text key={si} x={n.accent ? n.x + 13 : n.x + n.w / 2} y={n.y + 38 + si * 18}
              textAnchor={n.accent ? 'start' : 'middle'}
              fontSize={8.5} fontFamily="sans-serif" fill="var(--c-ink-2)">
              {s}
            </text>
          ))}
        </motion.g>
      ))}

      {NODES.filter(n => n.accent).map((n, i) => (
        <motion.rect key={`p-${n.id}`}
          x={n.x - 2} y={n.y - 2} width={n.w + 4} height={n.h + 4} rx={6}
          fill="none" stroke="rgba(137,168,178,0.22)" strokeWidth={2}
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{ duration: 2.8, delay: 1.4 + i * 0.5, repeat: Infinity, repeatDelay: 4 }}
        />
      ))}
    </svg>
  )
}
