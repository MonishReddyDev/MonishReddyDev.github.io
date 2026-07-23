import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatusTerminal from './components/StatusTerminal';
import ImpactMetrics from './components/ImpactMetrics';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Global Starfield Background */}
      <div className="starfield"></div>
      
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <StatusTerminal />
        <ImpactMetrics />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      
      <footer className="py-8 border-t border-white/5 bg-space-900 text-center relative z-10">
        <p className="text-muted-gray font-mono text-xs uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Monish Reddy. All systems nominal.
        </p>
      </footer>
    </div>
  );
}

export default App;
