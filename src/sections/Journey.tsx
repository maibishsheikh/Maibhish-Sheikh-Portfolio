import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, FastForward, Plane } from 'lucide-react';
import { legs, stops, type Stop } from '../data/journey';
import { clamp, scrollToId, useMediaQuery, useRafScroll, useReducedMotion } from '../hooks';
import { PlaneShape, PlaneIcon } from '../components/PlaneIcon';
import { SectionHead } from '../components/SectionHead';

const W = 1200, H = 300;
const D = 'M 40 230 C 190 230 230 70 400 96 S 640 262 800 176 S 1010 50 1160 84';
const PAD = 0.035;
const N = stops.length;

interface Props { onOpenProject: (id: string) => void }

function StopCard({ stop, onOpenProject, index }: { stop: Stop; onOpenProject: (id: string) => void; index: number }) {
  return (
    <article className={`stop-card glass leg-${stop.leg}`}>
      <div className="stop-meta">
        <span className="stop-num">Stop {index + 1} of {N}</span>
        <span className="stop-leg">{legs[stop.leg].name}</span>
      </div>
      <h3>{stop.title}</h3>
      <p className="stop-where"><span>{stop.when}</span><span aria-hidden="true">/</span><span>{stop.where}</span></p>
      <p className="stop-body">{stop.body}</p>
      <ul className="chips">{stop.chips.map((c) => <li key={c}>{c}</li>)}</ul>
      {stop.projectId && (
        <button className="link-btn" onClick={() => onOpenProject(stop.projectId!)}>
          Open case study <ArrowRight size={15} />
        </button>
      )}
      {stop.certId && (
        <button className="link-btn" onClick={() => scrollToId('credentials')}>
          See the certificate <ArrowRight size={15} />
        </button>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------ desktop: pinned flight */
function FlightDesktop({ onOpenProject }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const [pts, setPts] = useState<{ x: number; y: number }[]>([]);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const geo = useRef({ L: 0 });
  const target = useRef(0);
  const current = useRef(0);
  const raf = useRef(0);
  const reduce = useReducedMotion();

  const fracOf = (i: number) => PAD + (i / (N - 1)) * (1 - 2 * PAD);

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const L = path.getTotalLength();
    geo.current.L = L;
    setPts(Array.from({ length: N }, (_, i) => path.getPointAtLength(fracOf(i) * L)));
    if (trailRef.current) {
      trailRef.current.style.strokeDasharray = `${L}`;
      trailRef.current.style.strokeDashoffset = `${L}`;
    }
  }, []);

  const paint = (p: number) => {
    const path = pathRef.current, plane = planeRef.current, trail = trailRef.current;
    const L = geo.current.L;
    if (!path || !plane || !trail || !L) return;
    const f = PAD + p * (1 - 2 * PAD);
    const pt = path.getPointAtLength(f * L);
    const nx = path.getPointAtLength(Math.min(L, f * L + 2));
    const ang = (Math.atan2(nx.y - pt.y, nx.x - pt.x) * 180) / Math.PI;
    plane.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${ang}) scale(2) translate(-12 -12)`);
    trail.style.strokeDashoffset = `${L - f * L}`;
    const idx = Math.round(p * (N - 1));
    setActive((a) => (a === idx ? a : idx));
  };

  const loop = () => {
    const diff = target.current - current.current;
    current.current = reduce || Math.abs(diff) < 0.0008 ? target.current : current.current + diff * 0.14;
    paint(current.current);
    raf.current = current.current === target.current ? 0 : requestAnimationFrame(loop);
  };

  useRafScroll(() => {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const p = clamp(-r.top / total);
    target.current = p;
    setStarted((s) => (s === (p > 0.012) ? s : p > 0.012));
    if (!raf.current) raf.current = requestAnimationFrame(loop);
  });

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const jump = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (i / (N - 1)) * total + 2, behavior: reduce ? 'auto' : 'smooth' });
  };

  const stop = stops[active];
  return (
    <div className="flight" ref={sectionRef} style={{ height: `calc(100vh + ${N * 46}vh)` }}>
      <div className="flight-sticky">
        <div className="wrap flight-wrap">
          <div className="flight-head">
            <SectionHead title="Journey" lede="Fly the route: education and certificates first, then the projects I built along the way." />
            <button className="btn btn-ghost btn-sm" onClick={() => scrollToId('projects')}>
              <FastForward size={15} /> Skip the flight
            </button>
          </div>

          <div className="flight-legend" aria-hidden="true">
            <span className="lg learn"><i /> {legs.learn.name}</span>
            <span className="lg build"><i /> {legs.build.name}</span>
            <span className="lg count">Stop {active + 1} of {N}</span>
          </div>

          <div className="flight-map" style={{ aspectRatio: `${W} / ${H}` }}>
            <svg viewBox={`0 0 ${W} ${H}`} className="flight-svg" aria-hidden="true">
              <defs>
                <linearGradient id="trail-flight" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="var(--accent-2)" />
                  <stop offset="0.5" stopColor="var(--accent)" />
                  <stop offset="1" stopColor="var(--teal)" />
                </linearGradient>
              </defs>
              <path ref={pathRef} d={D} className="route-base" />
              <path ref={trailRef} d={D} className="route-trail" />
              <g ref={planeRef} className="route-plane"><g><PlaneShape /></g></g>
            </svg>
            <ol className="flight-nodes">
              {pts.map((pt, i) => (
                <li key={stops[i].id} style={{ left: `${(pt.x / W) * 100}%`, top: `${(pt.y / H) * 100}%` }}>
                  <button
                    className={`node leg-${stops[i].leg} ${i <= active ? 'is-passed' : ''} ${i === active ? 'is-current' : ''}`}
                    onClick={() => jump(i)}
                    aria-label={`Stop ${i + 1}: ${stops[i].title}`}
                    aria-current={i === active ? 'step' : undefined}
                  >
                    <span className="node-dot">{i + 1}</span>
                    <span className="node-label">{stops[i].short}</span>
                  </button>
                </li>
              ))}
            </ol>
            <p className={`fly-hint ${started ? 'is-gone' : ''}`}><Plane size={15} /> Scroll to fly</p>
          </div>

          <div className="flight-card" aria-live="polite">
            <StopCard key={stop.id} stop={stop} index={active} onOpenProject={onOpenProject} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ mobile: vertical flight */
function FlightMobile({ onOpenProject }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const plane = useRef<HTMLSpanElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const [passed, setPassed] = useState(0);

  useRafScroll(() => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const y = clamp(window.innerHeight * 0.6 - r.top, 0, r.height);
    if (fill.current) fill.current.style.height = `${y}px`;
    if (plane.current) plane.current.style.transform = `translate(-50%, ${y}px) rotate(90deg)`;
    let n = 0;
    cards.current.forEach((c) => { if (c && c.offsetTop + 28 <= y) n++; });
    setPassed((p) => (p === n ? p : n));
  });

  return (
    <div className="wrap">
      <SectionHead title="Journey" lede="Follow the plane down the route: education and certificates, then the projects I built." />
      <div className="flight-m" ref={box}>
        <span className="m-line" aria-hidden="true" />
        <span className="m-fill" ref={fill} aria-hidden="true" />
        <span className="m-plane" ref={plane} aria-hidden="true"><PlaneIcon size={26} /></span>
        {stops.map((s, i) => (
          <div key={s.id} ref={(el) => { cards.current[i] = el; }} className={`m-stop ${i < passed ? 'is-passed' : ''} ${i === passed - 1 ? 'is-current' : ''}`}>
            {(i === 0 || stops[i - 1].leg !== s.leg) && <h3 className={`m-leg leg-${s.leg}`}>{legs[s.leg].name}</h3>}
            <span className={`m-dot leg-${s.leg}`} aria-hidden="true">{i + 1}</span>
            <StopCard stop={s} index={i} onOpenProject={onOpenProject} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Journey({ onOpenProject }: Props) {
  const desktop = useMediaQuery('(min-width: 900px)');
  return (
    <section className="journey" id="journey" aria-label="Journey: education, credentials and projects">
      {desktop ? <FlightDesktop onOpenProject={onOpenProject} /> : <FlightMobile onOpenProject={onOpenProject} />}
    </section>
  );
}
