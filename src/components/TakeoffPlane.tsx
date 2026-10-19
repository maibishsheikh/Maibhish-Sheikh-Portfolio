import { useEffect, useRef } from 'react';
import { PlaneShape } from './PlaneIcon';
import { easeInOut, useReducedMotion } from '../hooks';

/**
 * The one orchestrated moment on load: a plane sweeps across the hero along a curve and leaves a contrail.
 * Skipped entirely under reduced motion.
 */
export function TakeoffPlane() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const svg = svgRef.current, path = pathRef.current, trail = trailRef.current, plane = planeRef.current;
    if (!svg || !path || !trail || !plane) return;
    const host = svg.parentElement!;
    const w = host.clientWidth, h = host.clientHeight;
    path.setAttribute('d', `M ${-70} ${h * 0.84} C ${w * 0.28} ${h * 0.96}, ${w * 0.5} ${h * 0.5}, ${w * 0.72} ${h * 0.3} S ${w * 1.02} ${h * 0.08}, ${w + 90} ${-h * 0.02}`);
    const L = path.getTotalLength();
    trail.setAttribute('d', path.getAttribute('d')!);
    trail.style.strokeDasharray = `${L}`;
    trail.style.strokeDashoffset = `${L}`;

    const dur = 3200, delay = 350;
    let raf = 0, start = 0;
    const size = w < 700 ? 1.5 : 2.1;
    const step = (now: number) => {
      if (!start) start = now;
      const t = Math.min(1, Math.max(0, (now - start - delay) / dur));
      const d = easeInOut(t) * L;
      const p = path.getPointAtLength(d);
      const q = path.getPointAtLength(Math.min(L, d + 2));
      const ang = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
      plane.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${ang}) scale(${size}) translate(-12 -12)`);
      trail.style.strokeDashoffset = `${L - d}`;
      if (t >= 1) {
        trail.style.transition = 'opacity 1.6s ease';
        trail.style.opacity = '0';
        plane.style.opacity = '0';
        return;
      }
      raf = requestAnimationFrame(step);
    };
    plane.style.opacity = '0';
    const reveal = window.setTimeout(() => { plane.style.opacity = '1'; }, delay);
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(reveal); };
  }, [reduce]);

  if (reduce) return null;
  return (
    <svg ref={svgRef} className="takeoff" aria-hidden="true">
      <defs>
        <linearGradient id="trail-g" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--accent-2)" stopOpacity="0" />
          <stop offset="0.5" stopColor="var(--accent-2)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <path ref={pathRef} fill="none" stroke="none" />
      <path ref={trailRef} fill="none" stroke="url(#trail-g)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 8" />
      <g ref={planeRef} style={{ opacity: 0 }}>
        <g fill="var(--text)" style={{ filter: 'drop-shadow(0 3px 8px color-mix(in srgb, var(--accent) 50%, transparent))' }}><PlaneShape /></g>
      </g>
    </svg>
  );
}
