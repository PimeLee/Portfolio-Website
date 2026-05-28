import React, { useLayoutEffect } from 'react';

import { Calendar, Star, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: "Freelance Developer",
      position: "Full-Stack Developer & UI/UX Designer",
      period: "2024 - Present",
      location: "Remote",
      description: "Working with clients to build custom web applications and digital solutions. Specializing in modern web technologies and user-centered design.",
      achievements: [
        "Delivered 10+ successful projects",
        "Maintained 100% client satisfaction",
        "Built responsive, accessible websites",
        "Implemented modern development practices"
      ],
      technologies: ["React", "Node.js", "JavaScript", "Tailwind CSS", "MongoDB", "AWS"]
    },
    {
      company: "Tech Solutions Agency",
      position: "Frontend Developer",
      period: "2023 - 2024",
      location: "Kathmandu, Nepal",
      description: "Developed responsive web applications using React, Node.js, and modern CSS frameworks. Collaborated with design teams to create pixel-perfect user interfaces.",
      achievements: [
        "Delivered 12+ client projects",
        "Improved page load speeds by 50%",
        "Implemented modern development practices",
        "Mentored junior developers"
      ],
      technologies: ["React", "Node.js", "JavaScript", "CSS3", "Figma", "Git"]
    },
    {
      company: "Digital Marketing Startup",
      position: "Junior Web Developer",
      period: "2022 - 2023",
      location: "Lalitpur, Nepal",
      description: "Built and maintained web applications using modern JavaScript frameworks. Participated in agile development processes and learned industry best practices.",
      achievements: [
        "Completed 15+ feature implementations",
        "Reduced bug reports by 40%",
        "Mastered React and Node.js fundamentals",
        "Contributed to team code reviews"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "MySQL"]
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-7xl font-bold text-white mb-6">
            Work <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A journey of growth, learning, and delivering exceptional results.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative animate-fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full border-4 border-gray-900 z-10"></div>
                
                <div className="ml-20 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/70 transition-all duration-300 border border-gray-700/50 hover:border-blue-400/30 group">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                        {exp.position}
                      </h3>
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Briefcase className="text-blue-400" size={18} />
                          <p className="text-blue-400 text-lg font-semibold">{exp.company}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="text-gray-400" size={16} />
                          <p className="text-gray-400">{exp.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-400 mb-4">
                        <Calendar className="mr-2" size={16} />
                        {exp.period}
                      </div>
                    </div>
                  </div>
                  
                  {/* Description */}
                  <p className="text-gray-300 mb-6 leading-relaxed text-lg">{exp.description}</p>
                  
                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                      <Star className="text-yellow-400 mr-2" size={20} />
                      Key Achievements:
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {exp.achievements.map((achievement, achIndex) => (
                        <div key={achIndex} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                          <span className="text-gray-300">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Technologies */}
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium hover:bg-blue-500/30 transition-colors duration-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Summary */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-12 border border-blue-400/20">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">Technical Expertise</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <h4 className="text-xl font-semibold text-blue-400 mb-4">Frontend</h4>
                <div className="space-y-2">
                  {["React", "Vue.js", "TypeScript", "Tailwind CSS", "Next.js"].map((tech, index) => (
                    <div key={index} className="text-gray-300">{tech}</div>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-xl font-semibold text-purple-400 mb-4">Backend</h4>
                <div className="space-y-2">
                  {["Node.js", "Express", "Python", "MongoDB", "PostgreSQL"].map((tech, index) => (
                    <div key={index} className="text-gray-300">{tech}</div>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-xl font-semibold text-pink-400 mb-4">Tools & Others</h4>
                <div className="space-y-2">
                  {["Git", "Docker", "AWS", "Figma", "Jest"].map((tech, index) => (
                    <div key={index} className="text-gray-300">{tech}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;






