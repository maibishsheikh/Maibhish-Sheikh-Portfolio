import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Briefcase, CornerDownLeft, Copy, FileText, Mail, Moon, Search, Sun, Compass } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { NAV } from '../nav';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { scrollToId, type Theme } from '../hooks';

interface Props {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenProject: (id: string) => void;
}

interface Cmd {
  id: string;
  label: string;
  hint: string;
  group: string;
  icon: JSX.Element;
  run: () => void;
}

export function CommandPalette({ open, onClose, theme, onToggleTheme, onOpenProject }: Props) {
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const cmds = useMemo<Cmd[]>(() => {
    const list: Cmd[] = [
      ...NAV.map((n) => ({
        id: `go-${n.id}`, label: `Go to ${n.label}`, hint: 'Section', group: 'Navigate',
        icon: <Compass size={16} />, run: () => scrollToId(n.id),
      })),
      ...projects.map((p) => ({
        id: `p-${p.id}`, label: p.name, hint: p.kind, group: 'Projects',
        icon: <Briefcase size={16} />, run: () => onOpenProject(p.id),
      })),
      {
        id: 'mail', label: 'Copy email address', hint: profile.email, group: 'Contact',
        icon: <Copy size={16} />, run: () => { navigator.clipboard?.writeText(profile.email).catch(() => undefined); },
      },
      { id: 'mailto', label: 'Write an email', hint: 'Opens your mail app', group: 'Contact', icon: <Mail size={16} />, run: () => { window.location.href = `mailto:${profile.email}`; } },
      { id: 'gh', label: 'Open GitHub', hint: 'github.com/maibishsheikh', group: 'Contact', icon: <Github size={16} />, run: () => window.open(profile.github, '_blank', 'noopener') },
      { id: 'li', label: 'Open LinkedIn', hint: 'Profile', group: 'Contact', icon: <Linkedin size={16} />, run: () => window.open(profile.linkedin, '_blank', 'noopener') },
      {
        id: 'theme', label: theme === 'night' ? 'Switch to day theme' : 'Switch to night theme', hint: 'Appearance', group: 'Settings',
        icon: theme === 'night' ? <Sun size={16} /> : <Moon size={16} />, run: onToggleTheme,
      },
    ];
    if (profile.resume) {
      list.splice(NAV.length + projects.length, 0, {
        id: 'cv', label: 'Download résumé', hint: 'PDF', group: 'Contact', icon: <FileText size={16} />,
        run: () => window.open(profile.resume, '_blank', 'noopener'),
      });
    }
    return list;
  }, [theme, onToggleTheme, onOpenProject]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return cmds;
    return cmds.filter((c) => `${c.label} ${c.hint} ${c.group}`.toLowerCase().includes(s));
  }, [q, cmds]);

  useEffect(() => {
    if (open) {
      setQ('');
      setIdx(0);
      const t = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => setIdx(0), [q]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>('[data-sel="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [idx]);

  const run = (c?: Cmd) => {
    if (!c) return;
    onClose();
    window.setTimeout(c.run, 60);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(results.length - 1, i + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(0, i - 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); run(results[idx]); }
    else if (e.key === 'Escape') { e.preventDefault(); onClose(); }
  };

  if (!open) return null;
  let lastGroup = '';
  return (
    <div className="palette-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Quick jump" onKeyDown={onKey}>
        <div className="palette-input">
          <Search size={18} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Jump to a section, project or link"
            aria-label="Search commands"
            aria-controls="palette-list"
            autoComplete="off"
          />
          <kbd>Esc</kbd>
        </div>
        <ul id="palette-list" ref={listRef} role="listbox">
          {results.length === 0 && <li className="palette-empty">Nothing matches “{q}”. Try “projects” or “email”.</li>}
          {results.map((c, i) => {
            const header = c.group !== lastGroup ? c.group : null;
            lastGroup = c.group;
            return (
              <li key={c.id} role="presentation">
                {header && <div className="palette-group">{header}</div>}
                <button
                  role="option"
                  aria-selected={i === idx}
                  data-sel={i === idx}
                  className={`palette-item ${i === idx ? 'is-sel' : ''}`}
                  onMouseEnter={() => setIdx(i)}
                  onClick={() => run(c)}
                >
                  <span className="palette-ico">{c.icon}</span>
                  <span className="palette-label">{c.label}</span>
                  <span className="palette-hint">{c.hint}</span>
                  {i === idx ? <CornerDownLeft size={14} /> : <ArrowUpRight size={14} className="ghost" />}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="palette-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span></div>
      </div>
    </div>
  );
}
