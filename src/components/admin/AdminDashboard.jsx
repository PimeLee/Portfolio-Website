import React, { useState } from 'react';
import {
  LayoutDashboard,
  FolderOpen,
  Settings,
  User,
  Briefcase,
  Mail,
  LogOut,
  Menu,
  X,
  Home,
} from 'lucide-react';

// Import admin components
import ProjectsAdmin from './ProjectsAdmin';
import ServicesAdmin from './ServicesAdmin';
import AboutAdmin from './AboutAdmin';
import ExperienceAdmin from './ExperienceAdmin';
import ContactAdmin from './ContactAdmin';

const AdminDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('projects');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'projects', label: 'Projects', icon: FolderOpen, color: 'blue' },
    { id: 'services', label: 'Services', icon: Settings, color: 'green' },
    { id: 'about', label: 'About', icon: User, color: 'purple' },
    { id: 'experience', label: 'Experience', icon: Briefcase, color: 'orange' },
    { id: 'contact', label: 'Contact', icon: Mail, color: 'pink' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'projects':
        return <ProjectsAdmin />;
      case 'services':
        return <ServicesAdmin />;
      case 'about':
        return <AboutAdmin />;
      case 'experience':
        return <ExperienceAdmin />;
      case 'contact':
        return <ContactAdmin />;
      default:
        return <ProjectsAdmin />;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    onLogout();
  };

  return (
    <div className="min-h-screen bg-gray-900 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-700">
          <h1 className="text-xl font-bold text-white">Admin Panel</h1>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* User Info */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <User className="text-white" size={20} />
            </div>
            <div>
              <p className="text-white font-medium">{user.email}</p>
              <p className="text-gray-400 text-sm capitalize">{user.role}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors duration-200 ${
                  isActive
                    ? `bg-${item.color}-500/20 text-${item.color}-400 border-r-2 border-${item.color}-500`
                    : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="absolute bottom-0 left-0 right-0 px-2 pb-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors duration-200"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-gray-400 hover:text-white"
              >
                <Menu size={24} />
              </button>
              <h2 className="text-2xl font-bold text-white capitalize">
                {menuItems.find((item) => item.id === activeTab)?.label ||
                  'Dashboard'}
              </h2>
            </div>

            <div className="flex items-center space-x-4">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Home size={20} />
                <span className="hidden sm:inline">View Site</span>
              </a>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 flex-1 overflow-auto">{renderContent()}</div>
      </div>
    </div>
  );
};

export default AdminDashboard;


