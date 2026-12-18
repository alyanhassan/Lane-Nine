import { useEffect } from 'react';
import { initSmooth, ScrollTrigger } from './lib/smooth';
import Preloader from './components/Preloader';
import Rail from './components/Rail';
import Header from './components/Header';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Mosaic from './components/Mosaic';
import Stats from './components/Stats';
import Sessions from './components/Sessions';
import Regulars from './components/Regulars';
import Club from './components/Club';
import Fifty from './components/Fifty';
import Contact from './components/Contact';
import Seam from './components/Seam';

export default function App() {
  useEffect(() => {
    const stop = initSmooth();
    // Fonts change line widths; re-measure triggers once they are in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return stop;
  }, []);

  return (
    <>
      <Preloader />
      <Rail />
      <Header />
      <main className="page">
        <Hero />
        <Manifesto />
        <Mosaic />
        <Stats />
        <Sessions />
        <Seam color="#0B1030" variant="boil" seed={3} />
        <Regulars />
        <Seam color="#F4E9E0" variant="boil" seed={11} />
        <Club />
        <Fifty />
        <Contact />
      </main>
    </>
  );
}
