import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Navigation from './components/Navigation';
import ParallaxBackground from './components/ParallaxBackground';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <ThemeProvider>
      <div className="relative">
        <ParallaxBackground />
        <Navigation />
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
        
        {/* Footer */}
        <footer className="py-8 text-center border-t border-white/10 backdrop-blur-lg">
          <div className="container mx-auto px-6">
            <p className="text-gray-400">
              © 2025 Gurmeet Singh. Crafted with passion and code.
            </p>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;