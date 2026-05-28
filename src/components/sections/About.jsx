import React from 'react';
import { GraduationCap, Award, Code, Palette, Server, Database } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'Frontend Development', level: 95, icon: Code },
    { name: 'Backend Development', level: 90, icon: Server },
    { name: 'UI/UX Design', level: 85, icon: Palette },
    { name: 'Database Management', level: 88, icon: Database }
  ];

  const qualifications = [
    {
      degree: "Bachelor of Computer Application",
      institution: "Tribhuvan University",
      period: "2022 - 2026",
      details: "Specialized in Web Development and Software Engineering"
    },
    // {
    //   degree: "Web Development Bootcamp",
    //   institution: "Tech Academy",
    //   period: "2019",
    //   details: "Intensive program covering modern web technologies and frameworks"
    // }
  ];

  const certifications = [
    "React Developer Certification",
    "JavaScript Algorithms and Data Structures",
    "Responsive Web Design",
    "Front End Development Libraries",
    "Back End Development and APIs"
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-7xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Passionate developer with a love for creating innovative solutions and beautiful user experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Story Section */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-white mb-6">My Story</h3>
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed text-lg">
                I'm a passionate full-stack developer with over 5 years of experience creating digital solutions 
                that bridge the gap between design and functionality. My journey began with a curiosity about 
                how things work on the web, and it has evolved into a career dedicated to crafting exceptional 
                user experiences.
              </p>
              <p className="text-gray-300 leading-relaxed text-lg">
                I specialize in modern web technologies including React, Node.js, and cloud platforms. 
                My approach combines technical expertise with creative problem-solving to deliver solutions 
                that not only work flawlessly but also delight users.
              </p>
              <p className="text-gray-300 leading-relaxed text-lg">
                When I'm not coding, you can find me exploring new technologies, contributing to open-source 
                projects, or mentoring aspiring developers in the community.
              </p>
            </div>
          </div>

          {/* Skills Section */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-white mb-6">Skills & Technologies</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name} className="animate-fade-in-right" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <skill.icon className="text-blue-400" size={20} />
                      </div>
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                    </div>
                    <span className="text-blue-400 font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-400 to-purple-400 h-3 rounded-full transition-all duration-1000 ease-out relative"
                      style={{ width: `${skill.level}%` }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="mb-20">
          <h3 className="text-4xl font-bold text-white mb-12 text-center">Education</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {qualifications.map((qual, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/70 transition-all duration-300 animate-fade-in-up border border-gray-700/50 hover:border-blue-400/30" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-start space-x-4">
                  <div className="p-4 bg-blue-500/20 rounded-xl">
                    <GraduationCap className="text-blue-400" size={28} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-semibold text-white mb-2">{qual.degree}</h4>
                    <p className="text-blue-400 mb-2 font-medium">{qual.institution}</p>
                    <p className="text-gray-400 text-sm mb-3">{qual.period}</p>
                    <p className="text-gray-300">{qual.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-4xl font-bold text-white mb-12 text-center">Certifications</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-gray-800/70 transition-all duration-300 animate-fade-in-up border border-gray-700/50 hover:border-yellow-400/30 group" style={{ animationDelay: `${index * 0.05}s` }}>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-yellow-500/20 rounded-lg group-hover:bg-yellow-500/30 transition-colors duration-300">
                    <Award className="text-yellow-400" size={24} />
                  </div>
                  <span className="text-gray-300 font-medium group-hover:text-white transition-colors duration-300">{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

