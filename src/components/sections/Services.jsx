import React, { useEffect, useLayoutEffect } from 'react';


import { Code, Palette, Server, Database, ArrowRight, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "Creating responsive, interactive web applications using React, Vue.js, and modern CSS frameworks.",
      technologies: ["React", "Vue.js", "TypeScript", "Tailwind CSS"],
      features: ["Responsive Design", "Performance Optimization", "Cross-browser Compatibility", "Modern UI/UX"]
    },
    {
      icon: Server,
      title: "Backend Development",
      description: "Building robust server-side applications and APIs using Node.js, Express, and various databases.",
      technologies: ["Node.js", "Express", "Python", "MongoDB"],
      features: ["RESTful APIs", "Database Design", "Authentication", "Cloud Deployment"]
    },
    {
      icon: Database,
      title: "Full-Stack Solutions",
      description: "End-to-end development solutions combining frontend and backend technologies for complete applications.",
      technologies: ["MERN Stack", "PostgreSQL", "AWS", "Docker"],
      features: ["Complete Solutions", "Scalable Architecture", "DevOps Integration", "Performance Monitoring"]
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Designing intuitive user interfaces and experiences that delight users and drive engagement.",
      technologies: ["Figma", "Adobe XD", "Sketch", "Prototyping"],
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"]
    }
  ];

  const process = [
    { 
      step: '01', 
      title: 'Discovery', 
      desc: 'Understanding your needs and goals',
      icon: '🔍'
    },
    { 
      step: '02', 
      title: 'Planning', 
      desc: 'Creating a detailed project roadmap',
      icon: '📋'
    },
    { 
      step: '03', 
      title: 'Development', 
      desc: 'Building your solution with precision',
      icon: '⚡'
    },
    { 
      step: '04', 
      title: 'Delivery', 
      desc: 'Launching and supporting your project',
      icon: '🚀'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-7xl font-bold text-white mb-6">
            My <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I offer comprehensive development services to bring your digital ideas to life.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/70 transform hover:scale-105 transition-all duration-300 animate-fade-in-up border border-gray-700/50 hover:border-blue-400/30 group" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl w-fit mb-6 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-300">
                <service.icon className="text-blue-400 group-hover:text-purple-400 transition-colors duration-300" size={32} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">{service.title}</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
              
              {/* Features */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-3">What you get:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="text-green-400" size={16} />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium hover:bg-blue-500/30 transition-colors duration-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div>
          <h3 className="text-4xl font-bold text-white mb-12 text-center">My Process</h3>
          <div className="grid md:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center animate-fade-in-up group" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative mb-6">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-blue-500/25">
                    <span className="text-white font-bold text-2xl">{step.step}</span>
                  </div>
                  <div className="text-4xl absolute -top-2 -right-2 group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                </div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">{step.title}</h4>
                <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-12 border border-blue-400/20">
            <h3 className="text-3xl font-bold text-white mb-4">Ready to Start Your Project?</h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss your ideas and create something amazing together. I'm here to help bring your vision to life.
            </p>
            <button className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 mx-auto shadow-lg hover:shadow-blue-500/25">
              <span>Get Started</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;






