import { Award, Users, Zap, Target } from 'lucide-react';

const About = () => {
  const expertise = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Process Automation",
      description: "Streamline complex business workflows with intelligent Zoho automations"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "CRM Optimization",
      description: "Transform customer relationships with strategic Zoho CRM implementations"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "System Integration",
      description: "Seamlessly connect Zoho with your existing tools and platforms"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Strategic Consulting",
      description: "Data-driven insights to optimize your Zoho ecosystem for maximum ROI"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Driving Digital Excellence Through 
                <span className="block text-gray-300">Zoho Innovation</span>
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                With over 3 years of specialized experience in Zoho ecosystems, I help businesses unlock their full potential through strategic implementations, custom automations, and seamless integrations. My approach combines technical expertise with deep business understanding to deliver solutions that drive real results.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white">Core Expertise</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {expertise.map((item, index) => (
                  <div 
                    key={index}
                    className="group p-6 bg-black/50 border border-white/10 rounded-2xl hover:bg-white hover:text-black transition-all duration-300 cursor-pointer transform hover:scale-105"
                  >
                    <div className="mb-4 text-white group-hover:text-black transition-colors duration-300">
                      {item.icon}
                    </div>
                    <h4 className="font-semibold text-lg mb-2 text-white group-hover:text-black">{item.title}</h4>
                    <p className="text-sm opacity-80">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-black/30 to-black/50 border border-white/10 p-8 rounded-2xl">
              <h3 className="text-xl font-semibold text-white mb-4">Why Choose Me?</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  Certified Zoho expert with proven track record
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  End-to-end project management and support
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  Custom solutions tailored to your business needs
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  Ongoing training and optimization support
                </li>
              </ul>
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center mt-12 lg:mt-0">
            <div className="relative">
              <div className="w-full max-w-sm sm:max-w-md aspect-square">
                <div className="absolute inset-0 bg-white rounded-3xl transform rotate-3 opacity-20"></div>
                <div className="relative bg-gray-800 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                  <img
                    src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop"
                    alt="Professional consultant at work"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;