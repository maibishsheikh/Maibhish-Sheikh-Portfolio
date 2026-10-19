import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV } from '../nav';
import { scrollToId, type Theme } from '../hooks';
import { profile } from '../data/profile';
import { gmailUrl } from '../lib/mail';

interface Props {
  active: string;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export function ThemeButton({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  return (
    <button
      className="icon-btn"
      onClick={onToggle}
      aria-label={theme === 'night' ? 'Switch to day theme' : 'Switch to night theme'}
      title={theme === 'night' ? 'Day theme' : 'Night theme'}
    >
      {theme === 'night' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export function Header({ active, theme, onToggleTheme, onOpenPalette }: Props) {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useLayoutEffect(() => {
    const place = () => {
      const el = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const go = (id: string) => { setOpen(false); scrollToId(id); };

  return (
    <>
      <header className={`site-header ${stuck ? 'is-stuck' : ''}`}>
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); go('home'); }} aria-label={`${profile.name}, back to top`}>
          <span className="brand-mark" aria-hidden="true">MS</span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <nav className="nav-pill" aria-label="Primary">
          <ul ref={listRef}>
            {pill && <span className="nav-slider" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} aria-hidden="true" />}
            {NAV.map((n) => (
              <li key={n.id} data-id={n.id}>
                <a
                  href={`#${n.id}`}
                  className={active === n.id ? 'is-active' : ''}
                  aria-current={active === n.id ? 'true' : undefined}
                  onClick={(e) => { e.preventDefault(); go(n.id); }}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button className="kbd-btn" onClick={onOpenPalette} aria-label="Open quick jump menu">
            <Command size={15} /> <span>Quick jump</span> <kbd>Ctrl K</kbd>
          </button>
          <ThemeButton theme={theme} onToggle={onToggleTheme} />
          <a className="btn btn-primary btn-sm hide-sm" href="#contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>
            Hire me
          </a>
          <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <Menu size={20} />
          </button>
        </div>
      </header>

      <div className={`sheet ${open ? 'is-open' : ''}`} aria-hidden={!open} role="dialog" aria-modal="true" aria-label="Site menu">
        <div className="sheet-top">
          <span className="brand-mark" aria-hidden="true">MS</span>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.id} style={{ transitionDelay: `${open ? 60 + i * 45 : 0}ms` }}>
              <a href={`#${n.id}`} tabIndex={open ? 0 : -1} onClick={(e) => { e.preventDefault(); go(n.id); }}>{n.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn btn-primary sheet-cta" tabIndex={open ? 0 : -1} href={gmailUrl()} target="_blank" rel="noopener noreferrer">Email {profile.firstName} on Gmail</a>
      </div>
    </>
  );
}
