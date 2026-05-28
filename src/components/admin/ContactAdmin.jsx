import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, AlertCircle, Link as LinkIcon, MoveVertical, Mail, Phone, MapPin, Github, Linkedin, Twitter, Facebook, Instagram, Globe, AtSign } from 'lucide-react';

const ContactAdmin = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [formData, setFormData] = useState({
    type: 'email',
    label: '',
    value: '',
    icon: '',
    url: '',
    order: 0,
    isActive: true,
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const iconMap = {
    email: Mail,
    mail: Mail,
    at: AtSign,
    phone: Phone,
    call: Phone,
    whatsapp: Phone,
    location: MapPin,
    map: MapPin,
    address: MapPin,
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    x: Twitter,
    facebook: Facebook,
    instagram: Instagram,
    website: Globe,
    globe: Globe,
    link: LinkIcon,
    portfolio: Globe,
  };

  const isEmoji = (str) => {
    if (!str) return false;
    return /[^\u0000-\u007F]/.test(str);
  };

  const renderIcon = (iconString, type) => {
    const key = (iconString || '').toString().trim().toLowerCase();
    const TypeIcon = iconMap[key] || iconMap[type?.toLowerCase?.()] || null;

    if (TypeIcon) {
      return <TypeIcon className="text-pink-400" size={20} />;
    }

    if (iconString && (isEmoji(iconString) || iconString.length <= 3)) {
      return <span className="text-pink-400 text-xl leading-none">{iconString}</span>;
    }

    const DefaultByType = iconMap[type?.toLowerCase?.()];
    if (DefaultByType) {
      return <DefaultByType className="text-pink-400" size={20} />;
    }

    return <LinkIcon className="text-pink-400" size={20} />;
  };

  const fetchContacts = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/contact', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setContacts(data);
      }
    } catch (err) {
      console.error('Error fetching contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const resetForm = () => {
    setFormData({
      type: 'email',
      label: '',
      value: '',
      icon: '',
      url: '',
      order: 0,
      isActive: true,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('adminToken');
      const url = editingContact ? `/api/contact/${editingContact._id}` : '/api/contact';
      const method = editingContact ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(editingContact ? 'Contact updated successfully!' : 'Contact created successfully!');
        setShowForm(false);
        setEditingContact(null);
        resetForm();
        fetchContacts();
      } else {
        const data = await response.json();
        setError(data.message || 'An error occurred');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);
    setFormData({
      type: contact.type,
      label: contact.label,
      value: contact.value,
      icon: contact.icon,
      url: contact.url || '',
      order: contact.order || 0,
      isActive: contact.isActive !== false,
    });
    setShowForm(true);
  };

  const handleDelete = async (contactId) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) return;

    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`/api/contact/${contactId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setSuccess('Contact deleted successfully!');
        fetchContacts();
      } else {
        setError('Failed to delete contact');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-white">Manage Contacts</h3>
        <button
          onClick={() => { setShowForm(true); setEditingContact(null); resetForm(); }}
          className="flex items-center space-x-2 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors duration-200"
        >
          <Plus size={20} />
          <span>Add Contact</span>
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center space-x-3">
          <AlertCircle className="text-red-400 flex-shrink-0" size={20} />
          <span className="text-red-300">{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <span className="text-green-300">{success}</span>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contacts.map((contact) => (
          <div key={contact._id} className="bg-gray-800 rounded-lg p-6 border border-gray-700 overflow-hidden">
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-2 min-w-0">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-pink-500/20 text-pink-300 rounded text-xs capitalize">{contact.type}</span>
                  {contact.isActive === false && (
                    <span className="px-2 py-1 bg-gray-600 text-gray-300 rounded text-xs">Inactive</span>
                  )}
                </div>
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    {renderIcon(contact.icon, contact.type)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-white font-semibold truncate">{contact.label}</h4>
                    <p className="text-gray-300 text-sm break-words">{contact.value}</p>
                    {contact.url && (
                      <a href={contact.url} target="_blank" rel="noreferrer" className="inline-flex items-center text-pink-300 text-xs mt-1 hover:text-pink-200 break-words">
                        <LinkIcon size={14} className="mr-1 flex-shrink-0" />
                        <span className="break-all">{contact.url}</span>
                      </a>
                    )}
                    {typeof contact.order === 'number' && (
                      <div className="flex items-center text-gray-400 text-xs mt-1">
                        <MoveVertical size={14} className="mr-1" /> Order: {contact.order}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex space-x-2 ml-4 shrink-0">
                <button
                  onClick={() => handleEdit(contact)}
                  className="p-2 bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors duration-200"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => handleDelete(contact._id)}
                  className="p-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors duration-200"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">{editingContact ? 'Edit Contact' : 'Add New Contact'}</h3>
              <button
                onClick={() => { setShowForm(false); setEditingContact(null); resetForm(); }}
                className="text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                  >
                    <option value="email">Email</option>
                    <option value="phone">Phone</option>
                    <option value="location">Location</option>
                    <option value="social">Social</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Icon (Emoji or Icon Name)</label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    placeholder="e.g., ✉️, mail, github, linkedin"
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Label</label>
                <input
                  type="text"
                  value={formData.label}
                  onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Value</label>
                <input
                  type="text"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">URL (optional)</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Order</label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <input
                    type="checkbox"
                    id="isActive"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="w-4 h-4 text-pink-500 bg-gray-700 border-gray-600 rounded focus:ring-pink-500"
                  />
                  <label htmlFor="isActive" className="text-sm font-medium text-gray-300">Active</label>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors duration-200"
                >
                  <Save size={20} />
                  <span>{editingContact ? 'Update Contact' : 'Create Contact'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setShowForm(false); setEditingContact(null); resetForm(); }}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactAdmin;

