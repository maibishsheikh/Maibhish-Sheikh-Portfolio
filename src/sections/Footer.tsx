import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';
import { scrollToId } from '../hooks';
import { PlaneIcon } from '../components/PlaneIcon';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <p><PlaneIcon size={16} /> Landed. Thanks for reading the whole route.</p>
        <p className="muted">© {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Vite.</p>
        <button className="btn btn-ghost btn-sm" onClick={() => scrollToId('home')}><ArrowUp size={15} /> Back to top</button>
      </div>
    </footer>
  );
}
