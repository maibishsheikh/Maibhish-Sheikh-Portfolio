import { Briefcase, Home, Layers, Mail, Route } from 'lucide-react';
import { scrollToId } from '../hooks';

const ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'journey', label: 'Journey', Icon: Route },
  { id: 'projects', label: 'Projects', Icon: Briefcase },
  { id: 'stack', label: 'Stack', Icon: Layers },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

/** Thumb-reachable navigation for phones. The full menu stays in the top bar. */
export function MobileDock({ active }: { active: string }) {
  const current = active === 'about' ? 'home' : active === 'credentials' ? 'stack' : active;
  return (
    <nav className="dock" aria-label="Quick navigation">
      {ITEMS.map(({ id, label, Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          className={current === id ? 'is-active' : ''}
          aria-current={current === id ? 'true' : undefined}
          onClick={(e) => { e.preventDefault(); scrollToId(id); }}
        >
          <Icon size={20} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
