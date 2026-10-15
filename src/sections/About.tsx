import { about } from '../data/profile';
import { SectionHead } from '../components/SectionHead';

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <SectionHead id="about-h" title="About" lede="Who I am and what I like building." />
        <div className="about-grid">
          <div className="about-text">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'lead' : undefined}>{p}</p>
            ))}
          </div>
          <dl className="facts glass">
            {about.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
