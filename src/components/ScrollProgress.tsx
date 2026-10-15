import { useRef } from 'react';
import { clamp, useRafScroll } from '../hooks';

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useRafScroll(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max) : 0})`;
  });
  return <div className="scroll-progress" ref={ref} aria-hidden="true" />;
}
