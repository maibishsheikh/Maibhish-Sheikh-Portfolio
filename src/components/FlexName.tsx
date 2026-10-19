import { useEffect, useRef } from 'react';
import { clamp, useReducedMotion } from '../hooks';

/**
 * Headline whose letters swell in weight and width as the pointer approaches (variable font axes).
 * Falls back to a static heading on touch devices and under reduced motion.
 */
export function FlexName({ lines }: { lines: string[] }) {
  const root = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = root.current;
    if (!el || reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLElement>('.flex-ch'));
    let raf = 0, mx = -9999, my = -9999, idle = true;

    const paint = () => {
      raf = 0;
      let any = false;
      for (const l of letters) {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        const k = clamp(1 - d / 220);
        if (k > 0.001) any = true;
        const f = k * k * (3 - 2 * k);
        l.style.fontVariationSettings = `'wght' ${Math.round(640 - 380 * f)}, 'wdth' ${Math.round(100 - 22 * f)}`;
        l.style.color = f > 0.35 ? 'var(--accent)' : '';
      }
      idle = !any;
    };
    const onMove = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(paint); };
    const onLeave = () => { mx = my = -9999; if (!idle && !raf) raf = requestAnimationFrame(paint); };
    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);
    return () => { window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerleave', onLeave); cancelAnimationFrame(raf); };
  }, [reduce]);

  return (
    <h1 className="flex-name" ref={root} aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span className="flex-line" key={line} aria-hidden="true" style={{ animationDelay: `${0.15 + li * 0.14}s` }}>
          {Array.from(line).map((ch, i) => (
            <span className="flex-ch" key={i}>{ch}</span>
          ))}
        </span>
      ))}
    </h1>
  );
}
