import React, { useState, useLayoutEffect, useEffect } from 'react';
import { Phone, MapPin, Mail, Send, Github, Linkedin, MessageCircle, Globe, AtSign } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [contacts, setContacts] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const hardcodedEmail = 'manandharsilas140@gmail.com';

  const getPrimaryEmail = () => {
    const emailItem = contacts.find(c => (c.type || '').toLowerCase() === 'email' && c.isActive !== false);
    return emailItem?.value || hardcodedEmail;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const recipient = getPrimaryEmail();
    const subject = encodeURIComponent(formData.subject || 'Portfolio Contact');
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const hardcodedContactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: '+977 9849646143',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
      borderColor: 'border-purple-400/30'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Available for Remote Work',
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-400/30'
    },
    {
      icon: Mail,
      title: 'Email',
      value: hardcodedEmail,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-400/30'
    }
  ];

  const hardcodedSocialLinks = [
    {
      icon: Github,
      href: 'https://github.com/SilasSRR',
      label: 'GitHub',
      color: 'hover:bg-gray-600',
      hoverColor: 'hover:shadow-gray-500/25'
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/silas-shrestha-3401ab272/',
      label: 'LinkedIn',
      color: 'hover:bg-blue-600',
      hoverColor: 'hover:shadow-blue-500/25'
    },
    {
      icon: Mail,
      href: `mailto:${hardcodedEmail}`,
      label: 'Email',
      color: 'hover:bg-purple-600',
      hoverColor: 'hover:shadow-purple-500/25'
    }
  ];

  const iconMap = {
    email: Mail,
    mail: Mail,
    at: AtSign,
    phone: Phone,
    call: Phone,
    location: MapPin,
    map: MapPin,
    address: MapPin,
    github: Github,
    linkedin: Linkedin,
    message: MessageCircle,
    website: Globe,
    globe: Globe,
  };

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await fetch('/api/contact');
        if (!res.ok) {
          return;
        }
        const data = await res.json();
        setContacts(Array.isArray(data) ? data : []);
      } catch {
        // silent fallback to hardcoded
      }
    };
    fetchContacts();
  }, []);

  const grouped = contacts.reduce((acc, item) => {
    if (item.isActive === false) return acc;
    const type = (item.type || 'other').toLowerCase();
    acc[type] = acc[type] || [];
    acc[type].push(item);
    return acc;
  }, {});

  const contactInfo = (grouped.phone?.length || grouped.location?.length || grouped.email?.length)
    ? [
        ...(grouped.phone || []).map(c => ({
          icon: iconMap[c.icon?.toLowerCase?.()] || Phone,
          title: c.label || 'Phone',
          value: c.value,
          color: 'text-purple-400',
          bgColor: 'bg-purple-500/20',
          borderColor: 'border-purple-400/30',
        })),
        ...(grouped.location || []).map(c => ({
          icon: iconMap[c.icon?.toLowerCase?.()] || MapPin,
          title: c.label || 'Location',
          value: c.value,
          color: 'text-green-400',
          bgColor: 'bg-green-500/20',
          borderColor: 'border-green-400/30',
        })),
        ...(grouped.email || []).map(c => ({
          icon: iconMap[c.icon?.toLowerCase?.()] || Mail,
          title: c.label || 'Email',
          value: c.value,
          color: 'text-blue-400',
          bgColor: 'bg-blue-500/20',
          borderColor: 'border-blue-400/30',
        })),
      ]
    : hardcodedContactInfo;

  const primaryEmail = getPrimaryEmail();

  const socialLinks = (grouped.social?.length)
    ? grouped.social.map(c => ({
        icon: iconMap[c.icon?.toLowerCase?.()] || Globe,
        href: c.url || c.value,
        label: c.label || 'Social',
        color: 'hover:bg-gray-600',
        hoverColor: 'hover:shadow-gray-500/25',
      })).concat([{
        icon: Mail,
        href: `mailto:${primaryEmail}`,
        label: 'Email',
        color: 'hover:bg-purple-600',
        hoverColor: 'hover:shadow-purple-500/25'
      }])
    : hardcodedSocialLinks.map(s => s.label === 'Email' ? { ...s, href: `mailto:${primaryEmail}` } : s);

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-7xl font-bold text-white mb-6">
            Get In <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Ready to start your next project? Let's discuss how I can help bring your ideas to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Let's Connect</h3>
              <p className="text-gray-300 mb-8 leading-relaxed text-lg">
                I'm always excited to work on new projects and collaborate with amazing people. 
                Whether you have a specific project in mind or just want to chat about possibilities, 
                I'd love to hear from you.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className={`flex items-center space-x-6 p-6 bg-gray-800/50 backdrop-blur-sm rounded-2xl border ${info.borderColor} hover:bg-gray-800/70 transition-all duration-300 animate-fade-in-left group`} style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className={`p-4 ${info.bgColor} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                    <info.icon className={`${info.color}`} size={28} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-1">{info.title}</h4>
                    <p className="text-gray-300">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-2xl font-bold text-white mb-6">Follow Me</h4>
              <div className="flex space-x-6">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? undefined : "_blank"}
                    rel={social.href.startsWith('mailto:') ? undefined : "noopener noreferrer"}
                    className={`p-4 bg-gray-800 rounded-xl ${social.color} transition-all duration-300 transform hover:scale-110 hover:shadow-lg ${social.hoverColor} group`}
                  >
                    <social.icon className="text-white group-hover:scale-110 transition-transform duration-300" size={28} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-blue-400/30 transition-all duration-300 animate-fade-in-right">
            <h3 className="text-3xl font-bold text-white mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all duration-300"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all duration-300"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all duration-300"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all duration-300 resize-none"
                  placeholder="Tell me about your project..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-blue-500/25 group"
              >
                <span>Send Message</span>
                <Send size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-12 border border-blue-400/20">
            <h3 className="text-3xl font-bold text-white mb-4">Let's Build Something Amazing</h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
              I typically respond within 24 hours. Whether you have a project in mind or just want to say hello, 
              I'd love to hear from you!
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <span>✓ Free consultation</span>
              <span>✓ Quick response time</span>
              <span>✓ Flexible collaboration</span>
              <span>✓ Competitive pricing</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;





