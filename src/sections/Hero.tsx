import { ArrowDown, Download, MapPin } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { credentials } from '../data/credentials';
import { scrollToId, useLocalTime } from '../hooks';
import { RouteNetwork } from '../components/RouteNetwork';
import { TakeoffPlane } from '../components/TakeoffPlane';
import { Horizon } from '../components/Horizon';
import { FlexName } from '../components/FlexName';

export function Hero({ theme }: { theme: string }) {
  const time = useLocalTime(profile.timezone);
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <RouteNetwork theme={theme} />
        <div className="hero-glow" />
        <TakeoffPlane />
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="status-chip">
            <span className="ping" aria-hidden="true" />
            {profile.availability}
          </p>
          <FlexName lines={['Maibhish', 'Sheikh']} />
          <p className="hero-role">
            <strong>{profile.role}</strong> building {profile.tagline}.
          </p>
          <p className="hero-lede">
            I design the data flow, write the API, wire the model and ship the interface. Five projects so far, from an ML-scored patient monitor to a queue-driven career platform.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#projects" onClick={(e) => { e.preventDefault(); scrollToId('projects'); }}>
              View projects
            </a>
            <a className="btn btn-ghost" href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact'); }}>
              Get in touch
            </a>
            {profile.resume && (
              <a className="btn btn-ghost" href={profile.resume} download>
                <Download size={16} /> Résumé
              </a>
            )}
          </div>
          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={18} /></a>
            <span className="loc"><MapPin size={15} /> {profile.location}</span>
          </div>
        </div>

        <aside className="cockpit" aria-label="Profile at a glance">
          <div className="cockpit-bar">
            <span className="dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="cockpit-title">flight-deck.tsx</span>
            <span className="cockpit-live"><span className="ping small" aria-hidden="true" /> live</span>
          </div>
          <div className="cockpit-body">
            <Horizon />
            <dl className="readouts">
              <div><dt>Local time</dt><dd>{time} IST</dd></div>
              <div><dt>Projects shipped</dt><dd>{projects.length}</dd></div>
              <div><dt>Credentials</dt><dd>{credentials.length}</dd></div>
              <div><dt>Core stack</dt><dd>MERN + FastAPI</dd></div>
            </dl>
          </div>
          <pre className="cockpit-code" aria-hidden="true">
{`const maibhish = {
  stack: ['React', 'Node', 'FastAPI'],
  building: 'AI-backed web products',
  openTo: ['internships', 'junior roles'],
};`}
          </pre>
        </aside>
      </div>

      <button className="scroll-cue" onClick={() => scrollToId('about')} aria-label="Scroll to About">
        <ArrowDown size={18} />
      </button>
    </section>
  );
}
