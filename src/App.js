import React, { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import IntroCurtain from './components/IntroCurtain';
import AmbientStage from './components/AmbientStage';
import CustomCursor from './components/CustomCursor';
import WebScrollEngine from './components/WebScrollEngine';
import CommandPalette from './components/CommandPalette';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  const handlePaletteClose = useCallback((mode) => {
    if (mode === 'toggle') {
      setPaletteOpen((prev) => !prev);
    } else {
      setPaletteOpen(false);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* overflow-x-clip keeps sticky scroll slides working reliably */}
      <div className="App relative overflow-x-clip bg-[#0d0d0f] text-zinc-200">
        <IntroCurtain />
        <AmbientStage />
        <CustomCursor />
        <WebScrollEngine />
        <CommandPalette open={paletteOpen} onClose={handlePaletteClose} />
        <Navbar onOpenPalette={() => setPaletteOpen(true)} />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
