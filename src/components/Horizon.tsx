import { useEffect, useRef } from 'react';
import { clamp, useReducedMotion } from '../hooks';

/** Artificial horizon instrument. Pitch follows page scroll, roll follows the pointer. */
export function Horizon() {
  const gRef = useRef<SVGGElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let roll = 0, pitch = 0, tr = 0, tp = 0, raf = 0;
    const onMove = (e: PointerEvent) => { tr = clamp((e.clientX / window.innerWidth - 0.5) * 2, -1, 1) * 14; };
    const onScroll = () => { tp = clamp(window.scrollY / 700, 0, 1) * 26; };
    const tick = () => {
      roll += (tr - roll) * 0.06;
      pitch += (tp - pitch) * 0.08;
      gRef.current?.setAttribute('transform', `rotate(${roll.toFixed(2)} 100 100) translate(0 ${pitch.toFixed(2)})`);
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll); };
  }, [reduce]);

  const ticks = [-30, -20, -10, 10, 20, 30];
  return (
    <svg className="horizon" viewBox="0 0 200 200" role="img" aria-label="Decorative artificial horizon instrument">
      <defs>
        <clipPath id="hz-clip"><circle cx="100" cy="100" r="86" /></clipPath>
        <linearGradient id="hz-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--hz-sky-top)" />
          <stop offset="1" stopColor="var(--hz-sky-low)" />
        </linearGradient>
        <linearGradient id="hz-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--hz-ground-top)" />
          <stop offset="1" stopColor="var(--hz-ground-low)" />
        </linearGradient>
      </defs>
      <g clipPath="url(#hz-clip)">
        <g ref={gRef}>
          <rect x="-100" y="-100" width="400" height="200" fill="url(#hz-sky)" />
          <rect x="-100" y="100" width="400" height="200" fill="url(#hz-ground)" />
          <line x1="-100" y1="100" x2="300" y2="100" stroke="var(--amber)" strokeWidth="1.5" />
          {ticks.map((t) => (
            <g key={t} stroke="rgba(255,255,255,.7)" strokeWidth="1">
              <line x1={100 - (Math.abs(t) === 20 ? 20 : 11)} x2={100 + (Math.abs(t) === 20 ? 20 : 11)} y1={100 + t * 1.3} y2={100 + t * 1.3} />
            </g>
          ))}
        </g>
      </g>
      <circle cx="100" cy="100" r="86" fill="none" stroke="var(--line-strong)" strokeWidth="2" />
      <circle cx="100" cy="100" r="94" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 5" />
      <path d="M62 104 H88 L100 112 L112 104 H138" fill="none" stroke="var(--amber)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="100" cy="100" r="3" fill="var(--amber)" />
      <path d="M100 8 L95 18 H105 Z" fill="var(--amber)" />
    </svg>
  );
}
