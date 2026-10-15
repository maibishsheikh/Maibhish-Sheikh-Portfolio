import { useRef } from 'react';
import { ExternalLink, Hourglass } from 'lucide-react';
import { Github } from '../components/BrandIcons';
import { projects } from '../data/projects';
import { SectionHead } from '../components/SectionHead';
import { ArchDiagram } from '../components/ArchDiagram';

interface Props { selected: string; onSelect: (id: string) => void }

export function Projects({ selected, onSelect }: Props) {
  const project = projects.find((p) => p.id === selected) ?? projects[0];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const next =
      e.key === 'Home' ? 0 : e.key === 'End' ? projects.length - 1
      : e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i + 1) % projects.length
      : (i - 1 + projects.length) % projects.length;
    onSelect(projects[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section className="section" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <SectionHead id="projects-h" title="Projects" lede="Five systems, each with the problem it solves, what I built and how the pieces connect." />
        <div className="proj">
          <div className="proj-tabs" role="tablist" aria-label="Projects" aria-orientation="vertical">
            {projects.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => { tabs.current[i] = el; }}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={p.id === project.id}
                aria-controls={`panel-${p.id}`}
                tabIndex={p.id === project.id ? 0 : -1}
                className={`proj-tab ${p.id === project.id ? 'is-active' : ''}`}
                onClick={() => onSelect(p.id)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="proj-tab-name">
                  {p.name}
                  {p.isNew && <span className="badge">New</span>}
                </span>
                <span className="proj-tab-kind">{p.kind}</span>
              </button>
            ))}
          </div>

          <article className="proj-panel glass" role="tabpanel" id={`panel-${project.id}`} aria-labelledby={`tab-${project.id}`} key={project.id}>
            <header className="proj-head">
              {project.logo && <img src={project.logo} alt="" width={56} height={56} className="proj-logo" loading="lazy" />}
              <div>
                <h3>{project.name}</h3>
                <p className="proj-kind">{project.kind}</p>
              </div>
            </header>
            <ul className="chips facts-row">{project.facts.map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="proj-summary">{project.summary}</p>

            <div className="proj-cols">
              <div>
                <h4>The problem</h4>
                <p>{project.problem}</p>
              </div>
              <div>
                <h4>What I built</h4>
                <ul className="built">{project.built.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
            </div>

            <h4 className="arch-h">How it fits together</h4>
            <ArchDiagram project={project} />

            <h4>Stack</h4>
            <ul className="chips mono">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>

            <div className="proj-links">
              {project.links.live ? (
                <a className="btn btn-primary" href={project.links.live} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={16} /> Live demo
                </a>
              ) : (
                <span className="btn btn-disabled" aria-disabled="true"><Hourglass size={16} /> Live link soon</span>
              )}
              <a className="btn btn-ghost" href={project.links.repo} target="_blank" rel="noopener noreferrer">
                <Github size={16} /> Source code
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
