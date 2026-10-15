import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { MobileDock } from './components/MobileDock';
import { WaypointRail } from './components/WaypointRail';
import { ScrollProgress } from './components/ScrollProgress';
import { CommandPalette } from './components/CommandPalette';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Journey } from './sections/Journey';
import { Projects } from './sections/Projects';
import { Stack } from './sections/Stack';
import { Credentials } from './sections/Credentials';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { projects } from './data/projects';
import { scrollToId, useScrollSpy, useTheme } from './hooks';
import { SECTION_IDS } from './nav';

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const active = useScrollSpy(SECTION_IDS);
  const [palette, setPalette] = useState(false);
  const [selected, setSelected] = useState(projects[0].id);

  const openProject = useCallback((id: string) => {
    setSelected(id);
    window.setTimeout(() => scrollToId('projects'), 30);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Honour deep links such as /#projects after the layout has settled.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && SECTION_IDS.includes(id)) window.setTimeout(() => scrollToId(id, false), 250);
  }, []);

  return (
    <>
      <a className="skip-link" href="#about" onClick={(e) => { e.preventDefault(); scrollToId('about'); }}>Skip to content</a>
      <ScrollProgress />
      <Header active={active} theme={theme} onToggleTheme={toggleTheme} onOpenPalette={() => setPalette(true)} />
      <WaypointRail active={active} />
      <main>
        <Hero theme={theme} />
        <About />
        <Journey onOpenProject={openProject} />
        <Projects selected={selected} onSelect={setSelected} />
        <Stack onOpenProject={openProject} />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <MobileDock active={active} />
      <CommandPalette
        open={palette}
        onClose={() => setPalette(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenProject={openProject}
      />
    </>
  );
}
