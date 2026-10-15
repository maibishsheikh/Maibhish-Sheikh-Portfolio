import { useMemo, useState } from 'react';
import { layers } from '../data/skills';
import { projects } from '../data/projects';
import { SectionHead } from '../components/SectionHead';

interface Props { onOpenProject: (id: string) => void }

export function Stack({ onOpenProject }: Props) {
  const [filter, setFilter] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);

  const pickedSkill = useMemo(
    () => layers.flatMap((l) => l.skills).find((s) => s.name === picked) ?? null,
    [picked],
  );

  return (
    <section className="section" id="stack" aria-labelledby="stack-h">
      <div className="wrap">
        <SectionHead id="stack-h" title="Stack" lede="Tools grouped by the layer they work in. Filter by project, or select a tool to see where I used it." />

        <div className="filter" role="group" aria-label="Highlight tools used in a project">
          <button className={`pill ${filter === null ? 'is-on' : ''}`} aria-pressed={filter === null} onClick={() => setFilter(null)}>All tools</button>
          {projects.map((p) => (
            <button key={p.id} className={`pill ${filter === p.id ? 'is-on' : ''}`} aria-pressed={filter === p.id} onClick={() => setFilter(filter === p.id ? null : p.id)}>
              {p.name}
            </button>
          ))}
        </div>

        <div className="layers">
          {layers.map((layer, li) => (
            <div className="layer glass" key={layer.id} style={{ ['--i' as string]: li }}>
              <div className="layer-head">
                <h3>{layer.name}</h3>
                <p>{layer.blurb}</p>
              </div>
              <ul className="skill-list">
                {layer.skills.map((s) => {
                  const dim = filter !== null && !s.used.includes(filter);
                  return (
                    <li key={s.name}>
                      <button
                        className={`skill ${dim ? 'is-dim' : ''} ${picked === s.name ? 'is-picked' : ''}`}
                        aria-pressed={picked === s.name}
                        onClick={() => setPicked(picked === s.name ? null : s.name)}
                      >
                        {s.name}
                        {s.used.length > 0 && <span className="count" aria-label={`used in ${s.used.length} projects`}>{s.used.length}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="readout glass" aria-live="polite">
          {pickedSkill ? (
            pickedSkill.used.length ? (
              <>
                <strong>{pickedSkill.name}</strong> is used in
                {pickedSkill.used.map((id) => {
                  const p = projects.find((x) => x.id === id)!;
                  return <button key={id} className="inline-link" onClick={() => onOpenProject(id)}>{p.name}</button>;
                })}
              </>
            ) : (
              <><strong>{pickedSkill.name}</strong> is in my toolkit but not part of a shipped project yet.</>
            )
          ) : (
            <>Select a tool to see which projects use it.</>
          )}
        </div>
      </div>
    </section>
  );
}
