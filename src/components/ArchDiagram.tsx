import { useMemo } from 'react';
import type { ArchNode, NodeKind, Project } from '../data/projects';
import { useReducedMotion } from '../hooks';

const NW = 132, NH = 48;
const KIND_LABEL: Record<NodeKind, string> = {
  client: 'Interface', api: 'API', data: 'Data store', ai: 'AI / ML', queue: 'Queue and workers', ext: 'External service',
};

/** Point where the line from `a` toward `b` leaves a's rectangle. */
function border(a: ArchNode, b: ArchNode, gap = 5) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const t = Math.min((NW / 2 + gap) / (Math.abs(dx) || 1e-6), (NH / 2 + gap) / (Math.abs(dy) || 1e-6));
  return { x: a.x + dx * t, y: a.y + dy * t };
}

export function ArchDiagram({ project }: { project: Project }) {
  const reduce = useReducedMotion();
  const { nodes, edges } = project.arch;
  const byId = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const kinds = Array.from(new Set(nodes.map((n) => n.kind)));
  const desc = `Architecture of ${project.name}: ${edges
    .map((e) => `${byId[e.from].label} to ${byId[e.to].label}`)
    .join(', ')}.`;

  return (
    <figure className="arch">
      <div className="arch-scroll">
        <svg viewBox="0 0 660 260" className="arch-svg" role="img" aria-label={desc}>
          <defs>
            <marker id={`ah-${project.id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="var(--muted)" />
            </marker>
          </defs>
          {edges.map((e, i) => {
            const a = byId[e.from], b = byId[e.to];
            const s = border(a, b), t = border(b, a, 7);
            const d = `M ${s.x.toFixed(1)} ${s.y.toFixed(1)} L ${t.x.toFixed(1)} ${t.y.toFixed(1)}`;
            const mx = (s.x + t.x) / 2, my = (s.y + t.y) / 2;
            return (
              <g key={`${e.from}-${e.to}-${i}`}>
                <path d={d} className="arch-edge" markerEnd={`url(#ah-${project.id})`} />
                {!reduce && (
                  <circle r="3.2" className="arch-packet">
                    <animateMotion dur={`${2.2 + (i % 3) * 0.5}s`} begin={`${i * 0.4}s`} repeatCount="indefinite" path={d} />
                  </circle>
                )}
                {e.label && (
                  <text x={mx} y={my - 7} textAnchor="middle" className="arch-edge-label">{e.label}</text>
                )}
              </g>
            );
          })}
          {nodes.map((n) => (
            <g key={n.id} transform={`translate(${n.x - NW / 2} ${n.y - NH / 2})`} className={`arch-node k-${n.kind}`}>
              <rect width={NW} height={NH} rx="10" />
              <text x={NW / 2} y="20" textAnchor="middle" className="arch-title">{n.label}</text>
              <text x={NW / 2} y="36" textAnchor="middle" className="arch-sub">{n.sub}</text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="arch-legend">
        {kinds.map((k) => (
          <span key={k} className={`k-${k}`}><i />{KIND_LABEL[k]}</span>
        ))}
      </figcaption>
    </figure>
  );
}
