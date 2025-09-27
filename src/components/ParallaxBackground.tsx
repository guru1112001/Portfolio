import React, { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ParallaxBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const container = containerRef.current;
      
      if (container) {
        const layers = container.querySelectorAll('[data-speed]');
        layers.forEach((layer) => {
          const speed = parseFloat((layer as HTMLElement).dataset.speed || '0');
          const yPos = -(scrolled * speed);
          (layer as HTMLElement).style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient Background */}
      <div 
        className={`absolute inset-0 ${
          theme === 'dark' 
            ? 'bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/30' 
            : 'bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50'
        }`}
        data-speed="0"
      />
      
      {/* Floating Shapes Layer 1 */}
      <div className="absolute inset-0" data-speed="0.2">
        <div className={`absolute top-20 left-10 w-32 h-32 rounded-full blur-xl opacity-30 ${
          theme === 'dark' ? 'bg-blue-500' : 'bg-blue-400'
        } animate-pulse`} />
        <div className={`absolute top-60 right-20 w-24 h-24 rounded-full blur-xl opacity-20 ${
          theme === 'dark' ? 'bg-purple-500' : 'bg-purple-400'
        } animate-pulse`} style={{ animationDelay: '1s' }} />
      </div>

      {/* Floating Shapes Layer 2 */}
      <div className="absolute inset-0" data-speed="0.5">
        <div className={`absolute top-40 right-10 w-40 h-40 rounded-full blur-2xl opacity-20 ${
          theme === 'dark' ? 'bg-indigo-500' : 'bg-indigo-400'
        } animate-pulse`} style={{ animationDelay: '2s' }} />
        <div className={`absolute bottom-40 left-20 w-28 h-28 rounded-full blur-xl opacity-25 ${
          theme === 'dark' ? 'bg-cyan-500' : 'bg-cyan-400'
        } animate-pulse`} style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0" data-speed="0.3">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 rounded-full ${
              theme === 'dark' ? 'bg-white' : 'bg-gray-600'
            } opacity-30 animate-pulse`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Geometric Patterns */}
      <div className="absolute inset-0" data-speed="0.1">
        <div className={`absolute top-1/4 left-1/4 w-0 h-0 border-l-[50px] border-r-[50px] border-b-[86px] border-transparent ${
          theme === 'dark' ? 'border-b-blue-500/10' : 'border-b-blue-400/20'
        } transform rotate-45`} />
        <div className={`absolute bottom-1/4 right-1/4 w-16 h-16 ${
          theme === 'dark' ? 'bg-purple-500/10' : 'bg-purple-400/20'
        } transform rotate-12`} />
      </div>
    </div>
  );
};

export default ParallaxBackground;