import React, { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Skills: React.FC = () => {
  const skillsRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  const skills = [
    { name: 'Laravel', level: 95, category: 'Backend' },
    { name: 'PHP', level: 90, category: 'Backend' },
    { name: 'Django', level: 80, category: 'Backend' },
    { name: 'REST APIs', level: 90, category: 'Backend' },
    { name: 'FilamentPHP', level: 85, category: 'Backend' },
    { name: 'Node.js', level: 70, category: 'Backend' },
    { name: 'HTML', level: 90, category: 'Frontend' },
    { name: 'CSS', level: 85, category: 'Frontend' },
    { name: 'JavaScript', level: 85, category: 'Frontend' },
    { name: 'Bootstrap', level: 80, category: 'Frontend' },
    { name: 'Tailwind', level: 80, category: 'Frontend' },
    { name: 'React', level: 70, category: 'Frontend' },
    { name: 'MySQL', level: 90, category: 'Database & Cloud' },
    { name: 'Firebase', level: 80, category: 'Database & Cloud' },
    { name: 'AWS S3', level: 85, category: 'Database & Cloud' },
    { name: 'Query Optimization', level: 85, category: 'Database & Cloud' },
    { name: 'GitHub', level: 90, category: 'Tools' },
    { name: 'Postman', level: 85, category: 'Tools' },
    { name: 'Docker', level: 75, category: 'Tools' },
    { name: 'Cpanel', level: 70, category: 'Tools' },
    { name: 'EC2', level: 70, category: 'Tools' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('[data-skill-level]');
            skillBars.forEach((bar, index) => {
              setTimeout(() => {
                const level = bar.getAttribute('data-skill-level');
                (bar as HTMLElement).style.width = `${level}%`;
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = Array.from(new Set(skills.map(skill => skill.category)));

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Skills & Expertise
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r ${
            theme === 'dark' 
              ? 'from-blue-400 to-purple-400' 
              : 'from-blue-600 to-purple-600'
          } mx-auto rounded-full`} />
        </div>

        <div ref={skillsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, categoryIndex) => (
            <div
              key={category}
              className={`backdrop-blur-lg rounded-3xl p-6 ${
                theme === 'dark' 
                  ? 'bg-white/5 border-white/10' 
                  : 'bg-gray-900/5 border-gray-200/20'
              } border shadow-xl`}
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <h3 className={`text-xl font-bold mb-6 text-center ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                {category}
              </h3>
              
              <div className="space-y-4">
                {skills
                  .filter(skill => skill.category === category)
                  .map((skill, index) => (
                    <div key={skill.name} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <span className={`font-medium ${
                          theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                          {skill.name}
                        </span>
                        <span className={`text-sm font-bold ${
                          theme === 'dark' 
                            ? 'text-blue-400' 
                            : 'text-blue-600'
                        }`}>
                          {skill.level}%
                        </span>
                      </div>
                      
                      <div className={`relative h-2 rounded-full overflow-hidden ${
                        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                      }`}>
                        <div
                          className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                          data-skill-level={skill.level}
                          style={{ width: '0%' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 animate-pulse" />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Floating Skill Icons */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-8 h-8 rounded-full ${
                theme === 'dark' ? 'bg-blue-500/10' : 'bg-blue-500/20'
              } animate-pulse`}
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;