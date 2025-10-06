import { useState, useEffect } from 'react';
import { Upload, Plus, CreditCard as Edit, Trash2, X, Star, Settings, Users, MessageSquare, Briefcase, Calendar, Tag, ExternalLink, CheckCircle, Clock, BarChart3, Link, Smartphone, Database, Workflow } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { Project, Testimonial, Service } from '../../types';

type TabType = 'projects' | 'testimonials' | 'services';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState<TabType>('projects');
  const [projects, setProjects] = useState<Project[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);

  // Form data states
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    image_url: '',
    client: '',
    category: 'CRM' as Project['category'],
    technologies: '',
    results: '',
    completed_date: ''
  });

  const [testimonialForm, setTestimonialForm] = useState({
    client_name: '',
    company: '',
    content: '',
    rating: 5
  });

  const [serviceForm, setServiceForm] = useState({
    title: '',
    description: '',
    icon: 'Settings',
    features: '',
    detailed_description: '',
    benefits: '',
    process: '',
    timeline: '',
    pricing: '',
    order_index: 0
  });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setDataLoading(true);
    await Promise.all([
      fetchProjects(),
      fetchTestimonials(),
      fetchServices()
    ]);
    setDataLoading(false);
  };

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('completed_date', { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const fetchTestimonials = async () => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTestimonials(data || []);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    }
  };

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) throw error;
      setServices(data || []);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let data: any;
      let table: string;

      if (activeTab === 'projects') {
        data = {
          ...projectForm,
          technologies: projectForm.technologies.split(',').map(tech => tech.trim()).filter(tech => tech)
        };
        table = 'projects';
      } else if (activeTab === 'testimonials') {
        data = testimonialForm;
        table = 'testimonials';
      } else if (activeTab === 'services') {
        data = {
          ...serviceForm,
          features: serviceForm.features.split(',').map(f => f.trim()).filter(f => f),
          benefits: serviceForm.benefits.split(',').map(b => b.trim()).filter(b => b),
          process: serviceForm.process.split(',').map(p => p.trim()).filter(p => p)
        };
        table = 'services';
      }

      // Debug logging
      console.log('Attempting to save:', { table, data });

      if (editingItem) {
        const { error } = await supabase
          .from(table)
          .update(data)
          .eq('id', editingItem.id);

        if (error) {
          console.error('Update error:', error);
          throw error;
        }
        alert(`${activeTab.slice(0, -1)} updated successfully!`);
      } else {
        const { error } = await supabase
          .from(table)
          .insert([data]);

        if (error) {
          console.error('Insert error:', error);
          throw error;
        }
        alert(`${activeTab.slice(0, -1)} added successfully!`);
      }

      resetForm();
      fetchAllData();
    } catch (error) {
      console.error('Error saving:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      alert(`Error saving: ${errorMessage}. Please check the console for details.`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    
    if (activeTab === 'projects') {
      setProjectForm({
        title: item.title,
        description: item.description,
        image_url: item.image_url,
        client: item.client,
        category: item.category,
        technologies: item.technologies.join(', '),
        results: item.results,
        completed_date: item.completed_date
      });
    } else if (activeTab === 'testimonials') {
      setTestimonialForm({
        client_name: item.client_name,
        company: item.company,
        content: item.content,
        rating: item.rating
      });
    } else if (activeTab === 'services') {
      setServiceForm({
        title: item.title,
        description: item.description,
        icon: item.icon,
        features: item.features.join(', '),
        detailed_description: item.detailed_description,
        benefits: item.benefits.join(', '),
        process: item.process.join(', '),
        timeline: item.timeline,
        pricing: item.pricing,
        order_index: item.order_index
      });
    }
    
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm(`Are you sure you want to delete this ${activeTab.slice(0, -1)}?`)) return;

    try {
      const { error } = await supabase
        .from(activeTab)
        .delete()
        .eq('id', id);

      if (error) throw error;
      fetchAllData();
      alert(`${activeTab.slice(0, -1)} deleted successfully!`);
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Error deleting. Please try again.');
    }
  };

  const resetForm = () => {
    setProjectForm({
      title: '',
      description: '',
      image_url: '',
      client: '',
      category: 'CRM',
      technologies: '',
      results: '',
      completed_date: ''
    });
    setTestimonialForm({
      client_name: '',
      company: '',
      content: '',
      rating: 5
    });
    setServiceForm({
      title: '',
      description: '',
      icon: 'Settings',
      features: '',
      detailed_description: '',
      benefits: '',
      process: '',
      timeline: '',
      pricing: '',
      order_index: 0
    });
    setEditingItem(null);
    setIsFormOpen(false);
  };

  const getCurrentData = () => {
    switch (activeTab) {
      case 'projects': return projects;
      case 'testimonials': return testimonials;
      case 'services': return services;
      default: return [];
    }
  };

  const getTabIcon = (tab: TabType) => {
    switch (tab) {
      case 'projects': return <Briefcase className="w-5 h-5" />;
      case 'testimonials': return <MessageSquare className="w-5 h-5" />;
      case 'services': return <Settings className="w-5 h-5" />;
    }
  };

  const getIconComponent = (iconName: string) => {
    const iconMap: { [key: string]: JSX.Element } = {
      'Settings': <Settings className="w-6 h-6" />,
      'Workflow': <Workflow className="w-6 h-6" />,
      'Link': <Link className="w-6 h-6" />,
      'BarChart3': <BarChart3 className="w-6 h-6" />,
      'Smartphone': <Smartphone className="w-6 h-6" />,
      'Database': <Database className="w-6 h-6" />
    };
    return iconMap[iconName] || <Settings className="w-6 h-6" />;
  };

  const renderForm = () => {
    if (activeTab === 'projects') {
      return (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Project Title *</label>
              <input
                type="text"
                value={projectForm.title}
                onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
                placeholder="Enter project title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Client *</label>
              <input
                type="text"
                value={projectForm.client}
                onChange={(e) => setProjectForm({...projectForm, client: e.target.value})}
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
                placeholder="Client name"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Description *</label>
            <textarea
              value={projectForm.description}
              onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
              required
              rows={4}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none resize-none transition-all duration-300"
              placeholder="Describe the project..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Image URL *</label>
            <input
              type="url"
              value={projectForm.image_url}
              onChange={(e) => setProjectForm({...projectForm, image_url: e.target.value})}
              required
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
              placeholder="https://images.pexels.com/..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Category *</label>
              <select
                value={projectForm.category}
                onChange={(e) => setProjectForm({...projectForm, category: e.target.value as Project['category']})}
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white focus:border-white focus:outline-none transition-all duration-300"
              >
                <option value="CRM">CRM</option>
                <option value="Automation">Automation</option>
                <option value="Integration">Integration</option>
                <option value="Analytics">Analytics</option>
                <option value="Custom Solution">Custom Solution</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Completion Date *</label>
              <input
                type="date"
                value={projectForm.completed_date}
                onChange={(e) => setProjectForm({...projectForm, completed_date: e.target.value})}
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white focus:border-white focus:outline-none transition-all duration-300"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Technologies *</label>
            <input
              type="text"
              value={projectForm.technologies}
              onChange={(e) => setProjectForm({...projectForm, technologies: e.target.value})}
              required
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
              placeholder="Zoho CRM, Zoho Flow, API Integration (comma-separated)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Results Achieved *</label>
            <textarea
              value={projectForm.results}
              onChange={(e) => setProjectForm({...projectForm, results: e.target.value})}
              required
              rows={3}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none resize-none transition-all duration-300"
              placeholder="Describe the measurable results and impact..."
            />
          </div>
        </div>
      );
    }

    if (activeTab === 'testimonials') {
      return (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Client Name *</label>
              <input
                type="text"
                value={testimonialForm.client_name}
                onChange={(e) => setTestimonialForm({...testimonialForm, client_name: e.target.value})}
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
                placeholder="Client's full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Company *</label>
              <input
                type="text"
                value={testimonialForm.company}
                onChange={(e) => setTestimonialForm({...testimonialForm, company: e.target.value})}
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
                placeholder="Company name"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Testimonial Content *</label>
            <textarea
              value={testimonialForm.content}
              onChange={(e) => setTestimonialForm({...testimonialForm, content: e.target.value})}
              required
              rows={5}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none resize-none transition-all duration-300"
              placeholder="Enter the client's testimonial..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Rating *</label>
            <select
              value={testimonialForm.rating}
              onChange={(e) => setTestimonialForm({...testimonialForm, rating: parseInt(e.target.value)})}
              required
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white focus:border-white focus:outline-none transition-all duration-300"
            >
              <option value={5}>5 Stars - Excellent</option>
              <option value={4}>4 Stars - Very Good</option>
              <option value={3}>3 Stars - Good</option>
              <option value={2}>2 Stars - Fair</option>
              <option value={1}>1 Star - Poor</option>
            </select>
          </div>
        </div>
      );
    }

    if (activeTab === 'services') {
      return (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Service Title *</label>
              <input
                type="text"
                value={serviceForm.title}
                onChange={(e) => setServiceForm({...serviceForm, title: e.target.value})}
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
                placeholder="Service name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Icon</label>
              <select
                value={serviceForm.icon}
                onChange={(e) => setServiceForm({...serviceForm, icon: e.target.value})}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white focus:border-white focus:outline-none transition-all duration-300"
              >
                <option value="Settings">Settings</option>
                <option value="Workflow">Workflow</option>
                <option value="Link">Link</option>
                <option value="BarChart3">BarChart3</option>
                <option value="Smartphone">Smartphone</option>
                <option value="Database">Database</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Short Description *</label>
            <textarea
              value={serviceForm.description}
              onChange={(e) => setServiceForm({...serviceForm, description: e.target.value})}
              required
              rows={3}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none resize-none transition-all duration-300"
              placeholder="Brief service description..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Detailed Description *</label>
            <textarea
              value={serviceForm.detailed_description}
              onChange={(e) => setServiceForm({...serviceForm, detailed_description: e.target.value})}
              required
              rows={4}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none resize-none transition-all duration-300"
              placeholder="Detailed service description..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Features *</label>
            <input
              type="text"
              value={serviceForm.features}
              onChange={(e) => setServiceForm({...serviceForm, features: e.target.value})}
              required
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
              placeholder="Feature 1, Feature 2, Feature 3 (comma-separated)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Benefits *</label>
            <input
              type="text"
              value={serviceForm.benefits}
              onChange={(e) => setServiceForm({...serviceForm, benefits: e.target.value})}
              required
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
              placeholder="Benefit 1, Benefit 2, Benefit 3 (comma-separated)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Process Steps *</label>
            <input
              type="text"
              value={serviceForm.process}
              onChange={(e) => setServiceForm({...serviceForm, process: e.target.value})}
              required
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
              placeholder="Step 1, Step 2, Step 3 (comma-separated)"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Timeline *</label>
              <input
                type="text"
                value={serviceForm.timeline}
                onChange={(e) => setServiceForm({...serviceForm, timeline: e.target.value})}
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
                placeholder="2-4 weeks"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Pricing *</label>
              <input
                type="text"
                value={serviceForm.pricing}
                onChange={(e) => setServiceForm({...serviceForm, pricing: e.target.value})}
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
                placeholder="Starting from $X"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Order Index</label>
              <input
                type="number"
                value={serviceForm.order_index}
                onChange={(e) => setServiceForm({...serviceForm, order_index: parseInt(e.target.value) || 0})}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
                placeholder="0"
              />
            </div>
          </div>
        </div>
      );
    }
  };

  const renderItems = () => {
    const data = getCurrentData();
    
    if (dataLoading) {
      return (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-gray-300">Loading {activeTab}...</p>
        </div>
      );
    }
    
    if (data.length === 0) {
      return (
        <div className="text-center py-12">
          <Upload className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No {activeTab} yet. Add your first {activeTab.slice(0, -1)} to get started!</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item: any) => (
          <div key={item.id} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:shadow-lg">
            {activeTab === 'projects' && (
              <>
                <div className="aspect-video bg-gray-700 rounded-lg mb-4 overflow-hidden">
                  {item.image_url ? (
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      <Upload className="w-8 h-8" />
                    </div>
                  )}
                </div>
                <h3 className="font-bold text-lg mb-2 text-white">{item.title}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-4 h-4 text-gray-400" />
                  <p className="text-gray-400 text-sm">{item.client}</p>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <p className="text-gray-500 text-xs">
                    {new Date(item.completed_date).toLocaleDateString()}
                  </p>
                </div>
                <div className="mb-3">
                  <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.description}</p>
              </>
            )}

            {activeTab === 'testimonials' && (
              <>
                <div className="flex items-center mb-3">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <h3 className="font-bold text-lg mb-2 text-white">{item.client_name}</h3>
                <p className="text-gray-400 text-sm mb-3">{item.company}</p>
                <p className="text-gray-300 text-sm line-clamp-3 mb-4">"{item.content}"</p>
              </>
            )}

            {activeTab === 'services' && (
              <>
                <div className="w-12 h-12 bg-gray-700 rounded-lg mb-4 flex items-center justify-center text-gray-400">
                  {getIconComponent(item.icon)}
                </div>
                <h3 className="font-bold text-lg mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm mb-3 line-clamp-2">{item.description}</p>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <p className="text-gray-500 text-xs">{item.timeline}</p>
                </div>
                <p className="text-gray-500 text-xs">Order: {item.order_index}</p>
              </>
            )}

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEdit(item)}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center gap-1"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors duration-200 flex items-center justify-center gap-1"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-800 rounded-2xl shadow-2xl border border-gray-700">
          {/* Header */}
          <div className="p-8 border-b border-gray-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Content Management</h1>
                <p className="text-gray-400">Manage your portfolio, testimonials, and services</p>
              </div>
              <button
                onClick={() => setIsFormOpen(true)}
                className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Add {activeTab.slice(0, -1)}
              </button>
            </div>

            {/* Tabs */}
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-1 bg-gray-700 p-1 rounded-xl">
              {(['projects', 'testimonials', 'services'] as TabType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                    activeTab === tab
                      ? 'bg-white text-black shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-gray-600'
                  }`}
                >
                  {getTabIcon(tab)}
                  <span className="capitalize">{tab}</span>
                  <span className="bg-gray-500 text-white text-xs px-2 py-1 rounded-full ml-1">
                    {getCurrentData().length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {renderItems()}
          </div>
        </div>
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 border border-gray-600 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">
                {editingItem ? `Edit ${activeTab.slice(0, -1)}` : `Add New ${activeTab.slice(0, -1)}`}
              </h2>
              <button
                onClick={resetForm}
                className="p-2 hover:bg-gray-700 rounded-full transition-colors duration-200"
              >
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {renderForm()}
              
              <div className="flex flex-col sm:flex-row gap-4 pt-6 mt-6 border-t border-gray-700">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      {editingItem ? `Update ${activeTab.slice(0, -1)}` : `Add ${activeTab.slice(0, -1)}`}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 border border-gray-600 text-gray-300 rounded-xl font-semibold hover:bg-gray-700 transition-all duration-300"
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

export default AdminPanel;