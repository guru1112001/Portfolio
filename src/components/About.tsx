import React from 'react';
import { Code, Palette, Zap } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const About: React.FC = () => {
  const { theme } = useTheme();

  const features = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code following best practices.'
    },
    {
      icon: Palette,
      title: 'API Development',
      description: 'Building robust REST APIs and integrating third-party services.'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Optimizing applications for speed, reducing bugs, and improving user experience.'
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            About Me
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r ${
            theme === 'dark' 
              ? 'from-blue-400 to-purple-400' 
              : 'from-blue-600 to-purple-600'
          } mx-auto rounded-full`} />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`backdrop-blur-lg rounded-3xl p-8 ${
            theme === 'dark' 
              ? 'bg-white/5 border-white/10' 
              : 'bg-gray-900/5 border-gray-200/20'
          } border shadow-xl`}>
            <h3 className={`text-2xl font-semibold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              Full Stack Developer & Problem Solver
            </h3>
            <p className={`text-lg leading-relaxed mb-6 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Full Stack Developer with over one year of experience in backend and frontend development, specializing in Laravel, PHP, and API development. I have built scalable, role-based multi-tenancy systems and enhanced backend architectures for mobile and web applications.
            </p>
            <p className={`text-lg leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              While my expertise lies in Laravel, I have working knowledge of React and Node.js, allowing me to adapt to diverse tech stacks. Dedicated to writing clean, efficient code with a focus on optimizing performance, reducing bugs by 70%, and enhancing user experience through scalable architectures.
            </p>
          </div>

          <div className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`group backdrop-blur-lg rounded-2xl p-6 transition-all duration-300 ${
                  theme === 'dark' 
                    ? 'bg-white/5 border-white/10 hover:bg-white/10' 
                    : 'bg-gray-900/5 border-gray-200/20 hover:bg-gray-900/10'
                } border hover:shadow-xl hover:scale-105`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${
                    theme === 'dark' 
                      ? 'from-blue-500/20 to-purple-500/20' 
                      : 'from-blue-500/10 to-purple-500/10'
                  } group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`w-6 h-6 ${
                      theme === 'dark' 
                        ? 'text-blue-400' 
                        : 'text-blue-600'
                    }`} />
                  </div>
                  <div>
                    <h4 className={`text-xl font-semibold mb-2 ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {feature.title}
                    </h4>
                    <p className={`${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;