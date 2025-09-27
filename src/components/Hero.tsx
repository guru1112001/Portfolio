import React, { useEffect, useRef } from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        
        const xPercent = (clientX / innerWidth - 0.5) * 20;
        const yPercent = (clientY / innerHeight - 0.5) * 20;
        
        heroRef.current.style.transform = `translate(${xPercent}px, ${yPercent}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto my-[5rem] px-6 text-center relative z-10">
        <div ref={heroRef} className="transition-transform duration-700 ease-out">
          <div className={`inline-block px-6 py-2 rounded-full backdrop-blur-lg ${
            theme === 'dark' 
              ? 'bg-white/5 border-white/10 text-gray-300' 
              : 'bg-gray-900/5 border-gray-200/20 text-gray-600'
          } border mb-8`}>
            Welcome to my digital space ✨
          </div>
          
          <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-6 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            <span className="block">Gurmeet</span>
            <span className={`block bg-gradient-to-r ${
              theme === 'dark' 
                ? 'from-blue-400 via-purple-400 to-pink-400' 
                : 'from-blue-600 via-purple-600 to-pink-600'
            } bg-clip-text text-transparent`}>
              Singh
            </span>
          </h1>
          
          <p className={`text-xl md:text-2xl mb-12 max-w-3xl mx-auto ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Full Stack Developer specializing in Laravel, PHP, and API development. Building scalable applications and optimizing performance for better user experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <button className={`group relative px-8 py-4 rounded-full font-semibold transition-all duration-300 ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white'
                : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white'
            } shadow-lg hover:shadow-xl hover:scale-105`}>
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </button>
            
            <div className="flex items-center space-x-4">
              {[
                { icon: Github, href: 'https://github.com/guru1112001', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/gurmeet-singh-gu2001', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:Gbhatia266@gmail.com', label: 'Email' }
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className={`p-3 rounded-full backdrop-blur-lg transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white'
                      : 'bg-gray-900/5 border-gray-200/20 text-gray-600 hover:bg-gray-900/10 hover:text-gray-900'
                  } border hover:scale-110`}
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <button
        onClick={scrollToAbout}
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce ${
          theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
        } transition-colors duration-300`}
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
};

export default Hero;