import React from 'react';
import { ArrowRight, Code, Users, Award, Zap } from 'lucide-react';

const Home = ({ setCurrentPage }) => {
  const stats = [
    { number: '50+', label: 'Projects Completed', icon: Code, color: 'text-blue-400' },
    { number: '5+', label: 'Years Experience', icon: Award, color: 'text-purple-400' },
    { number: '30+', label: 'Happy Clients', icon: Users, color: 'text-green-400' },
    { number: '100%', label: 'Client Satisfaction', icon: Zap, color: 'text-yellow-400' }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 hidden md:block">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            {/* Left Content */}
            <div className="order-2 lg:order-1 text-center lg:text-left space-y-4">
              <div className="animate-fade-in-up">
                <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-400/20 rounded-full text-blue-300 text-sm font-medium mb-6">
                  👋 Welcome to my portfolio
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                  Hi, I'm{' '}
                  <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                    Silas
                  </span>
                </h1>
                
                <p className="text-2xl lg:text-3xl text-gray-300 mb-8 leading-relaxed font-light">
                  Full-Stack Developer & UI/UX Designer
                </p>
                
                <p className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">
                  I create beautiful, functional, and user-centered digital experiences that make a difference. 
                  Passionate about turning ideas into reality through code and design.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
                  <button
                    onClick={() => setCurrentPage('projects')}
                    className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-blue-500/25"
                  >
                    <span>View My Work</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                  <button
                    onClick={() => setCurrentPage('contact')}
                    className="px-8 py-4 border-2 border-blue-400 text-blue-400 rounded-xl font-medium hover:bg-blue-400 hover:text-white transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-blue-400/25"
                  >
                    Get In Touch
                  </button>
                </div>
              </div>
            </div>
            
            {/* Right Content - Profile Image */}
            <div className="order-1 lg:order-2 lg:pl-12 flex justify-center">
              <div className="relative animate-fade-in-right">
                <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden mx-auto relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-purple-400/20 to-pink-400/20 rounded-full animate-pulse"></div>
                  <img
                    src="\images\meme.png"
                    alt="Silas Shrestha Profile"
                    className="w-full h-full object-cover rounded-full border-4 border-blue-400/30 hover:border-purple-400/50 transition-all duration-500"
                  />
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 animate-bounce"></div>
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-10 animate-pulse"></div>
                <div className="absolute top-1/2 -left-12 w-16 h-16 bg-gradient-to-r from-pink-400 to-yellow-400 rounded-full opacity-15 animate-bounce" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-gray-800/30 backdrop-blur-sm border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 justify-items-center">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in-up group" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-800 rounded-xl mb-4 group-hover:bg-gray-700 transition-colors duration-300">
                  <stat.icon className={`${stat.color} group-hover:scale-110 transition-transform duration-300`} size={28} />
                </div>
                <div className={`text-4xl lg:text-5xl font-bold ${stat.color} mb-2`}>{stat.number}</div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

