import { useEffect, useState } from 'react';
import Hero from './components/hero';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import ContactForm from './components/ContactForm';
import SocialMagnet from './components/SocialMagnet';
import { SmoothCursor } from './components/ui/smooth-cursor';
import useLenis from './hooks/useLenis';
import './App.css';

function App() {
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useLenis();

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const updatePointer = () => setHasFinePointer(pointerQuery.matches);

    updatePointer();
    pointerQuery.addEventListener('change', updatePointer);

    return () => pointerQuery.removeEventListener('change', updatePointer);
  }, []);

  return (
    <>
      {hasFinePointer && <SmoothCursor />}
      <Navbar />
      <main id="home">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <ContactForm />
      </main>
      <SocialMagnet />
    </>
  );
}

export default App;

