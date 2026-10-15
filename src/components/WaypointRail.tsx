import { useRef } from 'react';
import { NAV } from '../nav';
import { clamp, scrollToId, useRafScroll } from '../hooks';
import { PlaneIcon } from './PlaneIcon';

/** Desktop-only flight plan along the right edge: one waypoint per section and a plane tracking page progress. */
export function WaypointRail({ active }: { active: string }) {
  const planeRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useRafScroll(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? clamp(window.scrollY / max) : 0;
    const h = trackRef.current?.clientHeight ?? 0;
    if (planeRef.current) planeRef.current.style.transform = `translate(-50%, ${p * h}px) rotate(90deg)`;
    if (fillRef.current) fillRef.current.style.transform = `scaleY(${p})`;
  });

  const items = [{ id: 'home', label: 'Top' }, ...NAV];
  return (
    <aside className="rail" aria-label="Page waypoints">
      <div className="rail-track" ref={trackRef}>
        <span className="rail-line" />
        <span className="rail-fill" ref={fillRef} />
        <span className="rail-plane" ref={planeRef}><PlaneIcon size={16} /></span>
        {items.map((n, i) => (
          <button
            key={n.id}
            className={`rail-dot ${active === n.id ? 'is-active' : ''}`}
            style={{ top: `${(i / (items.length - 1)) * 100}%` }}
            onClick={() => scrollToId(n.id)}
            aria-label={`Go to ${n.label}`}
          >
            <span className="rail-label">{n.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
