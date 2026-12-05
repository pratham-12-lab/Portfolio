import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import HowIWork from './components/HowIWork';
import Education from './components/Education';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import MotionToggle from './components/MotionToggle';
import './App.css';

function App() {
  const [motionEnabled, setMotionEnabled] = useState(true);

  useEffect(() => {
    // Check user's motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setMotionEnabled(false);
    }
  }, []);

  return (
    <div className="app" data-motion={motionEnabled}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      
      <Navbar motionEnabled={motionEnabled} />
      <MotionToggle enabled={motionEnabled} onToggle={setMotionEnabled} />
      
      <main id="main-content">
        <Hero motionEnabled={motionEnabled} />
        <About motionEnabled={motionEnabled} />
        <Projects motionEnabled={motionEnabled} />
        <HowIWork motionEnabled={motionEnabled} />
        <Education motionEnabled={motionEnabled} />
        <Skills motionEnabled={motionEnabled} />
        <Achievements motionEnabled={motionEnabled} />
        <Contact motionEnabled={motionEnabled} />
      </main>
    </div>
  );
}

export default App;
