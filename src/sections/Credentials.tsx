import { useEffect, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { credentials, type Credential } from '../data/credentials';
import { SectionHead } from '../components/SectionHead';

function Lightbox({ item, onClose }: { item: Credential; onClose: () => void }) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <figure>
        <button ref={btn} className="icon-btn lb-close" onClick={onClose} aria-label="Close certificate"><X size={20} /></button>
        <img src={item.image} alt={`Certificate: ${item.title}`} />
        <figcaption>{item.title} · {item.issuer}</figcaption>
      </figure>
    </div>
  );
}

export function Credentials() {
  const [open, setOpen] = useState<Credential | null>(null);
  return (
    <section className="section" id="credentials" aria-labelledby="cred-h">
      <div className="wrap">
        <SectionHead id="cred-h" title="Credentials" lede="Industry and university-backed certificates, with dates and scores as printed on them." />
        <ul className="cred-grid">
          {credentials.map((c) => (
            <li key={c.id}>
              <button className="cred glass" onClick={() => setOpen(c)} aria-label={`View certificate: ${c.title}`}>
                <span className="cred-thumb">
                  <img src={c.image} alt="" loading="lazy" width={450} height={300} />
                  <span className="cred-zoom"><Maximize2 size={16} /> View</span>
                </span>
                <span className="cred-body">
                  <span className="cred-top"><span className="cred-date">{c.date}</span><span className="cred-score">{c.score}</span></span>
                  <strong>{c.title}</strong>
                  <span className="cred-issuer">{c.issuer}</span>
                  <span className="cred-detail">{c.detail}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open && <Lightbox item={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
