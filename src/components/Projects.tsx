import React, { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Projects: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  const projects = [
    {
      title: 'POS System',
      description: 'Architected and deployed a POS system in Laravel, covering product management, manufacturing, inventory, purchases, sales, returns, and shipping workflows, handling 10K+ transactions monthly. Integrated Shopify APIs & webhooks for real-time synchronization, reducing manual updates by 80%.',
      technologies: ['Laravel', 'Shopify APIs', 'MySQL'],
      image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=600',
      github: '#',
      live: '#'
    },
    {
      title: 'Educational CMS with Multi-Tenancy',
      description: 'Designed and built a scalable, multi-tenant CMS with role-based authentication, user access controls, and content modules. Integrated AWS S3 for storage, reducing load times by 40% and improving performance. Reduced redundant queries and improved database efficiency by 30%.',
      technologies: ['Laravel', 'Filament', 'MySQL', 'AWS S3'],
      image: 'https://images.pexels.com/photos/4145153/pexels-photo-4145153.jpeg?auto=compress&cs=tinysrgb&w=600',
      github: '#',
      live: '#'
    },
    {
      title: 'Admin Dashboard for Mobile App Backend',
      description: 'Engineered a web-based admin panel for mobile app content management, enabling real-time updates and moderation via APIs, resulting in a 50% faster content update process. Integrated real-time features using Firebase, enabling instant user interactions.',
      technologies: ['Laravel', 'REST APIs', 'Firebase', 'MySQL'],
      image: 'https://images.pexels.com/photos/669996/pexels-photo-669996.jpeg?auto=compress&cs=tinysrgb&w=600',
      github: '#',
      live: '#'
    },
    {
      title: 'URL Shortener',
      description: 'Shortened URLs using Django and implemented a copy code function using Django and Bootstrap. Refactored Django URL shortening module, applying DRY principles to eliminate 150+ lines of redundant code, and improved code readability by 30%.',
      technologies: ['Django', 'Bootstrap', 'Python'],
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600',
      github: '#',
      live: '#'
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Featured Projects
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r ${
            theme === 'dark' 
              ? 'from-blue-400 to-purple-400' 
              : 'from-blue-600 to-purple-600'
          } mx-auto rounded-full`} />
        </div>

        <div className="relative">
          <div
            ref={scrollRef}
            className="flex overflow-x-auto scrollbar-hide space-x-6 pb-6"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={`group min-w-[320px] backdrop-blur-lg rounded-3xl overflow-hidden transition-all duration-500 ${
                  theme === 'dark' 
                    ? 'bg-white/5 border-white/10 hover:bg-white/10' 
                    : 'bg-gray-900/5 border-gray-200/20 hover:bg-gray-900/10'
                } border hover:shadow-2xl hover:scale-105`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.github}
                      className={`p-2 rounded-full backdrop-blur-lg ${
                        theme === 'dark' 
                          ? 'bg-white/20 text-white hover:bg-white/30' 
                          : 'bg-gray-900/20 text-white hover:bg-gray-900/30'
                      } transition-colors duration-300`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={project.live}
                      className={`p-2 rounded-full backdrop-blur-lg ${
                        theme === 'dark' 
                          ? 'bg-white/20 text-white hover:bg-white/30' 
                          : 'bg-gray-900/20 text-white hover:bg-gray-900/30'
                      } transition-colors duration-300`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className={`text-xl font-bold mb-3 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm mb-4 line-clamp-3 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 text-xs rounded-full ${
                          theme === 'dark' 
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                            : 'bg-blue-500/10 text-blue-600 border border-blue-500/20'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={() => scroll('left')}
            className={`absolute left-0 top-1/2 transform -translate-y-1/2 p-3 rounded-full backdrop-blur-lg transition-all duration-300 ${
              theme === 'dark' 
                ? 'bg-white/10 text-white hover:bg-white/20' 
                : 'bg-gray-900/10 text-gray-900 hover:bg-gray-900/20'
            } border ${
              theme === 'dark' ? 'border-white/10' : 'border-gray-200/20'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={() => scroll('right')}
            className={`absolute right-0 top-1/2 transform -translate-y-1/2 p-3 rounded-full backdrop-blur-lg transition-all duration-300 ${
              theme === 'dark' 
                ? 'bg-white/10 text-white hover:bg-white/20' 
                : 'bg-gray-900/10 text-gray-900 hover:bg-gray-900/20'
            } border ${
              theme === 'dark' ? 'border-white/10' : 'border-gray-200/20'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;