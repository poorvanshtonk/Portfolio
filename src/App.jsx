import { useRef } from 'react';
import Intro from './components/Intro.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Journey from './components/Journey.jsx';
import Work from './components/Work.jsx';
import Toolkit from './components/Toolkit.jsx';
import Beyond from './components/Beyond.jsx';
import Contact from './components/Contact.jsx';
import { useWorlds } from './hooks/useWorlds.js';
import { useParticles } from './hooks/useParticles.js';

export default function App() {
  const canvas = useRef(null);
  useWorlds();
  useParticles(canvas);

  return (
    <>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="world" data-w={i} aria-hidden="true" />
      ))}
      <canvas ref={canvas} aria-hidden="true" />
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Journey />
        <Work />
        <Toolkit />
        <Beyond />
        <Contact />
      </main>
    </>
  );
}
