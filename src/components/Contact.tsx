import React, { useState } from 'react';
import { Send, MapPin, Mail } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Contact: React.FC = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Location',
      details: 'Delhi, India'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'Gbhatia266@gmail.com'
    }
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Let's Work Together
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r ${
            theme === 'dark' 
              ? 'from-blue-400 to-purple-400' 
              : 'from-blue-600 to-purple-600'
          } mx-auto rounded-full`} />
          <p className={`mt-6 text-lg max-w-2xl mx-auto ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Have a project in mind? Let's discuss how we can bring your ideas to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            {contactInfo.map((info, index) => (
              <div
                key={info.title}
                className={`group flex items-center space-x-4 p-6 rounded-2xl backdrop-blur-lg transition-all duration-300 ${
                  theme === 'dark' 
                    ? 'bg-white/5 border-white/10 hover:bg-white/10' 
                    : 'bg-gray-900/5 border-gray-200/20 hover:bg-gray-900/10'
                } border hover:shadow-xl hover:scale-105`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`p-3 rounded-xl bg-gradient-to-br ${
                  theme === 'dark' 
                    ? 'from-blue-500/20 to-purple-500/20' 
                    : 'from-blue-500/10 to-purple-500/10'
                } group-hover:scale-110 transition-transform duration-300`}>
                  <info.icon className={`w-6 h-6 ${
                    theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                  }`} />
                </div>
                <div>
                  <h3 className={`text-lg font-semibold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {info.title}
                  </h3>
                  <p className={`${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {info.details}
                  </p>
                </div>
              </div>
            ))}

            {/* Floating Elements */}
            <div className="relative">
              <div className={`absolute -top-4 -right-4 w-16 h-16 rounded-full ${
                theme === 'dark' ? 'bg-blue-500/10' : 'bg-blue-500/20'
              } animate-pulse`} />
              <div className={`absolute -bottom-4 -left-4 w-12 h-12 rounded-full ${
                theme === 'dark' ? 'bg-purple-500/10' : 'bg-purple-500/20'
              } animate-pulse`} style={{ animationDelay: '1s' }} />
            </div>
          </div>

          {/* Contact Form */}
          <div className={`backdrop-blur-lg rounded-3xl p-8 ${
            theme === 'dark' 
              ? 'bg-white/5 border-white/10' 
              : 'bg-gray-900/5 border-gray-200/20'
          } border shadow-xl`}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className={`w-full px-4 py-3 rounded-xl backdrop-blur-lg transition-all duration-300 ${
                      theme === 'dark'
                        ? 'bg-white/5 border-white/10 text-white placeholder-gray-400 focus:bg-white/10 focus:border-blue-400'
                        : 'bg-gray-900/5 border-gray-200/20 text-gray-900 placeholder-gray-500 focus:bg-gray-900/10 focus:border-blue-500'
                    } border focus:outline-none focus:ring-2 focus:ring-blue-400/20`}
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                    className={`w-full px-4 py-3 rounded-xl backdrop-blur-lg transition-all duration-300 ${
                      theme === 'dark'
                        ? 'bg-white/5 border-white/10 text-white placeholder-gray-400 focus:bg-white/10 focus:border-blue-400'
                        : 'bg-gray-900/5 border-gray-200/20 text-gray-900 placeholder-gray-500 focus:bg-gray-900/10 focus:border-blue-500'
                    } border focus:outline-none focus:ring-2 focus:ring-blue-400/20`}
                  />
                </div>
              </div>
              
              <div>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                  className={`w-full px-4 py-3 rounded-xl backdrop-blur-lg transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-white/5 border-white/10 text-white placeholder-gray-400 focus:bg-white/10 focus:border-blue-400'
                      : 'bg-gray-900/5 border-gray-200/20 text-gray-900 placeholder-gray-500 focus:bg-gray-900/10 focus:border-blue-500'
                  } border focus:outline-none focus:ring-2 focus:ring-blue-400/20`}
                />
              </div>
              
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows={5}
                  required
                  className={`w-full px-4 py-3 rounded-xl backdrop-blur-lg transition-all duration-300 resize-none ${
                    theme === 'dark'
                      ? 'bg-white/5 border-white/10 text-white placeholder-gray-400 focus:bg-white/10 focus:border-blue-400'
                      : 'bg-gray-900/5 border-gray-200/20 text-gray-900 placeholder-gray-500 focus:bg-gray-900/10 focus:border-blue-500'
                  } border focus:outline-none focus:ring-2 focus:ring-blue-400/20`}
                />
              </div>
              
              <button
                type="submit"
                className={`w-full group relative px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white'
                    : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white'
                } shadow-lg hover:shadow-xl hover:scale-105`}
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Send Message</span>
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute top-20 right-20 w-32 h-32 rounded-full ${
          theme === 'dark' ? 'bg-blue-500/5' : 'bg-blue-500/10'
        } animate-pulse`} />
        <div className={`absolute bottom-20 left-20 w-24 h-24 rounded-full ${
          theme === 'dark' ? 'bg-purple-500/5' : 'bg-purple-500/10'
        } animate-pulse`} style={{ animationDelay: '2s' }} />
      </div>
    </section>
  );
};

export default Contact;