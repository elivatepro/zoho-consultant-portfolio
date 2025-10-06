import { useState, useEffect } from 'react';
import { Settings, BarChart3, Link, Smartphone, Database, Workflow, X, CheckCircle, Clock, Users } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Service } from '../types';

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    fetchServices();
  }, []);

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
    } finally {
      setLoading(false);
    }
  };

  const getIconComponent = (iconName: string) => {
    const iconMap: { [key: string]: JSX.Element } = {
      'Settings': <Settings className="w-8 h-8" />,
      'Workflow': <Workflow className="w-8 h-8" />,
      'Link': <Link className="w-8 h-8" />,
      'BarChart3': <BarChart3 className="w-8 h-8" />,
      'Smartphone': <Smartphone className="w-8 h-8" />,
      'Database': <Database className="w-8 h-8" />
    };
    return iconMap[iconName] || <Settings className="w-8 h-8" />;
  };

  const openServiceModal = (service: Service) => {
    setSelectedService(service);
  };

  const closeServiceModal = () => {
    setSelectedService(null);
  };

  if (loading) {
    return (
      <section id="services" className="py-16 lg:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
            <p className="mt-4 text-gray-300">Loading services...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="services" className="py-16 lg:py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Comprehensive Zoho Solutions
            </h2>
            <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              From initial setup to advanced customizations, I provide end-to-end Zoho services that transform how your business operates and grows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-gray-900 border border-white/10 p-8 rounded-2xl hover:shadow-2xl hover:shadow-white/5 transition-all duration-500 hover:border-white/20 transform hover:-translate-y-2 cursor-pointer"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-black transition-all duration-300">
                    {getIconComponent(service.icon)}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-base text-gray-300 leading-relaxed">{service.description}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-white">Key Features:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3 text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 bg-white rounded-full group-hover:bg-black transition-colors duration-300"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      openServiceModal(service);
                    }}
                    className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform group-hover:scale-105 text-base"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <div className="bg-white text-black p-12 rounded-3xl">
              <h3 className="text-3xl font-bold mb-6">Ready to Transform Your Business?</h3>
              <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                Let's discuss how we can optimize your Zoho ecosystem for maximum efficiency and growth.
              </p>
              <button 
                onClick={() => window.open('https://bokox.pro', '_blank')}
                className="bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105"
              >
                Schedule Free Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService !== null && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gray-900 border border-white/20 rounded-2xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
            <div className="relative p-4 sm:p-6 lg:p-8">
              <button
                onClick={closeServiceModal}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 lg:top-6 lg:right-6 bg-white/10 backdrop-blur-sm text-white p-1.5 sm:p-2 rounded-full hover:bg-white/20 transition-colors duration-200"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <div className="space-y-4 sm:space-y-6 lg:space-y-8">
                {/* Header */}
                <div className="flex items-start gap-3 sm:gap-4 lg:gap-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-white/10 rounded-xl lg:rounded-2xl flex items-center justify-center text-white flex-shrink-0">
                    {getIconComponent(selectedService.icon)}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 sm:mb-3">
                      {selectedService.title}
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed">
                      {selectedService.detailed_description}
                    </p>
                  </div>
                </div>

                {/* Key Benefits */}
                <div className="bg-white/5 p-4 sm:p-5 lg:p-6 rounded-xl border border-white/10">
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
                    Key Benefits
                  </h3>
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-3">
                    {selectedService.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-gray-300">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Process */}
                <div className="bg-white/5 p-4 sm:p-5 lg:p-6 rounded-xl border border-white/10">
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2">
                    <Workflow className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
                    Implementation Process
                  </h3>
                  <ol className="space-y-2 sm:space-y-3">
                    {selectedService.process.map((step, index) => (
                      <li key={index} className="flex items-start gap-3 sm:gap-4 text-sm sm:text-base text-gray-300">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-400/20 text-blue-400 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold flex-shrink-0">
                          {index + 1}
                        </div>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Timeline and Pricing */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
                  <div className="bg-white/5 p-4 sm:p-5 lg:p-6 rounded-xl border border-white/10">
                    <h3 className="text-base sm:text-lg font-semibold text-white mb-2 sm:mb-3 flex items-center gap-2">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                      Timeline
                    </h3>
                    <p className="text-sm sm:text-base text-gray-300">{selectedService.timeline}</p>
                  </div>
                  
                  <div className="bg-white/5 p-4 sm:p-5 lg:p-6 rounded-xl border border-white/10">
                    <h3 className="text-base sm:text-lg font-semibold text-white mb-2 sm:mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                      Investment
                    </h3>
                    <p className="text-sm sm:text-base text-gray-300">{selectedService.pricing}</p>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-white/10">
                  <button
                    onClick={() => window.open('https://bokox.pro', '_blank')}
                    className="w-full bg-white text-black py-3 sm:py-3.5 px-4 sm:px-6 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 text-sm sm:text-base"
                  >
                    Get Started with This Service
                  </button>
                  <button
                    onClick={() => window.open('https://bokox.pro', '_blank')}
                    className="w-full border border-white/20 text-white py-3 sm:py-3.5 px-4 sm:px-6 rounded-xl font-semibold hover:bg-white/5 transition-all duration-300 text-sm sm:text-base"
                  >
                    Schedule Consultation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Services;