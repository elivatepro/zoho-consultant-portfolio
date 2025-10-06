import { useState, useEffect } from 'react';
import { ExternalLink, Calendar, Tag, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Project } from '../types';

const Portfolio = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'CRM', 'Automation', 'Integration', 'Analytics', 'Custom Solution'];

  useEffect(() => {
    fetchProjects();
  }, []);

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
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  // Fallback sample projects if no projects in database
  const sampleProjects: Project[] = [
    {
      id: '1',
      title: 'E-commerce CRM Integration',
      description: 'Complete Zoho CRM setup with automated lead scoring and email campaigns for online retail business.',
      image_url: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      client: 'TechRetail Co.',
      category: 'CRM',
      technologies: ['Zoho CRM', 'Zoho Campaigns', 'API Integration'],
      results: 'Increased lead conversion by 45% and reduced manual data entry by 80%',
      completed_date: '2024-01-15',
      created_at: '2024-01-15'
    },
    {
      id: '2',
      title: 'Manufacturing Workflow Automation',
      description: 'Streamlined production processes with custom Zoho Creator apps and automated approval workflows.',
      image_url: 'https://images.pexels.com/photos/3862634/pexels-photo-3862634.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      client: 'Industrial Solutions LLC',
      category: 'Automation',
      technologies: ['Zoho Creator', 'Zoho Flow', 'Custom Workflows'],
      results: 'Reduced processing time by 60% and improved data accuracy to 99.5%',
      completed_date: '2024-02-20',
      created_at: '2024-02-20'
    },
    {
      id: '3',
      title: 'Multi-Platform Data Sync',
      description: 'Integrated Zoho with Shopify, QuickBooks, and custom applications for seamless data flow.',
      image_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      client: 'Global Commerce Inc.',
      category: 'Integration',
      technologies: ['Zoho CRM', 'Shopify API', 'QuickBooks Integration'],
      results: 'Eliminated data silos and achieved 100% data synchronization across platforms',
      completed_date: '2024-03-10',
      created_at: '2024-03-10'
    }
  ];

  const displayProjects = projects.length > 0 ? filteredProjects : sampleProjects;

  if (loading) {
    return (
      <section id="portfolio" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
            <p className="mt-4 text-gray-300">Loading projects...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
    <section id="portfolio" className="py-12 sm:py-16 lg:py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4">
            Explore successful Zoho implementations that have transformed businesses across various industries.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-12 px-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 sm:px-6 py-1.5 sm:py-2 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                selectedCategory === category
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white border border-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-black border border-white/10 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-white/5 transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden h-40 sm:h-48">
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ExternalLink className="w-8 h-8 text-white" />
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm text-black text-xs font-medium px-2 sm:px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    {new Date(project.completed_date).toLocaleDateString()}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Tag className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="font-medium">{project.client}</span>
                  </div>

                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-white/10 text-gray-300 text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 p-3 sm:p-4 rounded-xl border border-white/10">
                  <h4 className="font-semibold text-white text-xs sm:text-sm mb-1 sm:mb-2">Results:</h4>
                  <p className="text-xs sm:text-sm text-gray-300">{project.results}</p>
                </div>

                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="w-full bg-white text-black py-2.5 sm:py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform group-hover:scale-105 text-sm sm:text-base"
                >
                  View Case Study
                </button>
              </div>
            </div>
          ))}
        </div>

        {displayProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-300">No projects found for the selected category.</p>
          </div>
        )}
      </div>
    </section>

    {/* Project Detail Modal */}
    {selectedProject && (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-gray-900 border border-white/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="relative">
            <img
              src={selectedProject.image_url}
              alt={selectedProject.title}
              className="w-full h-64 sm:h-80 object-cover rounded-t-2xl"
            />
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/70 transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="absolute top-4 left-4">
              <span className="bg-white/90 backdrop-blur-sm text-black text-sm font-medium px-3 py-1 rounded-full">
                {selectedProject.category}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">{selectedProject.title}</h2>
              <p className="text-gray-300 text-lg leading-relaxed">{selectedProject.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-white mb-3">Project Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-300">
                    <Tag className="w-4 h-4" />
                    <span className="font-medium">Client:</span> {selectedProject.client}
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">Completed:</span> {new Date(selectedProject.completed_date).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-white mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-white/10 text-gray-300 text-sm px-3 py-1 rounded-full border border-white/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
              <h3 className="font-semibold text-white text-lg mb-3">Results Achieved</h3>
              <p className="text-gray-300 leading-relaxed">{selectedProject.results}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => window.open('https://bokox.pro', '_blank')}
                className="flex-1 bg-white text-black py-3 px-6 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300"
              >
                Start Similar Project
              </button>
              <button
                onClick={() => setSelectedProject(null)}
                className="flex-1 border border-white/20 text-white py-3 px-6 rounded-xl font-semibold hover:bg-white/5 transition-all duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
};

export default Portfolio;