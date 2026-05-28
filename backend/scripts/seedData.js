import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Project from '../models/Project.js';
import Service from '../models/Service.js';
import About from '../models/About.js';
import Experience from '../models/Experience.js';
import Contact from '../models/Contact.js';

dotenv.config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Project.deleteMany({});
    await Service.deleteMany({});
    await About.deleteMany({});
    await Experience.deleteMany({});
    await Contact.deleteMany({});

    // Create admin user
    const adminUser = new User({
      email: process.env.ADMIN_EMAIL || 'admin@silasshrestha.dev',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'admin'
    });
    await adminUser.save();
    console.log('Admin user created');

    // Seed projects
    const projects = [
      {
        title: "Portfolio Website",
        description: "A modern, responsive portfolio website built with React and Tailwind CSS, featuring smooth animations and a clean design.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
        technologies: ["React", "Tailwind CSS", "Vite", "Lucide Icons"],
        github: "https://github.com/silasshrestha/portfolio",
        live: "https://silasshrestha.dev",
        category: "frontend",
        featured: true,
        order: 0
      },
      {
        title: "Tourism Web App",
        description: "A modern tourism platform for exploring destinations, booking tours, and experiencing virtual guides with real-time updates.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=300&fit=crop",
        technologies: ["React", "Express", "MongoDB", "Mapbox"],
        github: "https://github.com/silasshrestha/tourism-app",
        live: "https://tourism.silasshrestha.dev",
        category: "fullstack",
        featured: true,
        order: 1
      },
      {
        title: "E-Learning Platform",
        description: "A comprehensive online learning platform with video streaming, progress tracking, and interactive quizzes.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=300&fit=crop",
        technologies: ["React", "Express", "PostgreSQL", "AWS S3"],
        github: "https://github.com/SilasSRR/LMS",
        live: "https://learn.silasshrestha.dev",
        category: "fullstack",
        featured: true,
        order: 2
      }
    ];

    for (const project of projects) {
      const newProject = new Project(project);
      await newProject.save();
    }
    console.log('Projects seeded');

    // Seed services
    const services = [
      {
        title: "Frontend Development",
        description: "Creating beautiful, responsive, and interactive user interfaces using modern technologies.",
        icon: "Code",
        features: ["React & Next.js", "Vue.js & Nuxt.js", "Responsive Design", "Performance Optimization"],
        order: 0
      },
      {
        title: "Backend Development",
        description: "Building robust server-side applications and APIs that power your digital solutions.",
        icon: "Server",
        features: ["Node.js & Express", "Python & Django", "Database Design", "API Development"],
        order: 1
      },
      {
        title: "UI/UX Design",
        description: "Designing intuitive and engaging user experiences that delight your customers.",
        icon: "Palette",
        features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
        order: 2
      }
    ];

    for (const service of services) {
      const newService = new Service(service);
      await newService.save();
    }
    console.log('Services seeded');

    // Seed about content
    const aboutContent = [
      {
        title: "My Story",
        content: "I'm a passionate full-stack developer with over 5 years of experience creating digital solutions that bridge the gap between design and functionality. My journey began with a curiosity about how things work on the web, and it has evolved into a career dedicated to crafting exceptional user experiences.",
        type: "story",
        order: 0
      },
      {
        title: "Skills & Technologies",
        content: "I specialize in modern web technologies including React, Node.js, and cloud platforms. My approach combines technical expertise with creative problem-solving to deliver solutions that not only work flawlessly but also delight users.",
        type: "skills",
        skills: [
          { name: 'Frontend Development', level: 95, icon: 'Code' },
          { name: 'Backend Development', level: 90, icon: 'Server' },
          { name: 'UI/UX Design', level: 85, icon: 'Palette' },
          { name: 'Database Management', level: 88, icon: 'Database' }
        ],
        order: 1
      },
      {
        title: "Education",
        content: "My educational background provides a strong foundation in computer science and software engineering principles.",
        type: "education",
        qualifications: [
          {
            degree: "Bachelor of Computer Application",
            institution: "Tribhuvan University",
            period: "2022 - 2026",
            details: "Specialized in Web Development and Software Engineering"
          }
        ],
        order: 2
      },
      {
        title: "Certifications",
        content: "Continuous learning and professional development are key to staying current in the fast-paced tech industry.",
        type: "certifications",
        certifications: [
          "React Developer Certification",
          "JavaScript Algorithms and Data Structures",
          "Responsive Web Design",
          "Front End Development Libraries",
          "Back End Development and APIs"
        ],
        order: 3
      }
    ];

    for (const about of aboutContent) {
      const newAbout = new About(about);
      await newAbout.save();
    }
    console.log('About content seeded');

    // Seed experiences
    const experiences = [
      {
        title: "Full-Stack Developer",
        company: "Tech Solutions Inc.",
        location: "Remote",
        period: "2022 - Present",
        description: "Leading development of web applications using React, Node.js, and cloud technologies. Collaborating with cross-functional teams to deliver high-quality software solutions.",
        technologies: ["React", "Node.js", "MongoDB", "AWS", "Docker"],
        current: true,
        order: 0
      },
      {
        title: "Frontend Developer",
        company: "Digital Agency",
        location: "Kathmandu, Nepal",
        period: "2020 - 2022",
        description: "Developed responsive web applications and collaborated with designers to implement pixel-perfect UI designs. Focused on performance optimization and user experience.",
        technologies: ["React", "Vue.js", "TypeScript", "Sass", "Webpack"],
        current: false,
        order: 1
      }
    ];

    for (const experience of experiences) {
      const newExperience = new Experience(experience);
      await newExperience.save();
    }
    console.log('Experiences seeded');

    // Seed contact information
    const contacts = [
      {
        type: "email",
        label: "Email",
        value: "hello@silasshrestha.dev",
        icon: "Mail",
        order: 0
      },
      {
        type: "phone",
        label: "Phone",
        value: "+977 98XXXXXXXX",
        icon: "Phone",
        order: 1
      },
      {
        type: "location",
        label: "Location",
        value: "Kathmandu, Nepal",
        icon: "MapPin",
        order: 2
      },
      {
        type: "social",
        label: "GitHub",
        value: "silasshrestha",
        icon: "Github",
        url: "https://github.com/silasshrestha",
        order: 3
      },
      {
        type: "social",
        label: "LinkedIn",
        value: "silas-shrestha",
        icon: "Linkedin",
        url: "https://linkedin.com/in/silas-shrestha",
        order: 4
      }
    ];

    for (const contact of contacts) {
      const newContact = new Contact(contact);
      await newContact.save();
    }
    console.log('Contact information seeded');

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();



