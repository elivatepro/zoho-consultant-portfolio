import { useState, useEffect, useRef } from 'react';
import { Search, Users, Settings, Rocket, CheckCircle, ArrowRight } from 'lucide-react';

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const processSteps = [
    {
      icon: <Search className="w-8 h-8" />,
      title: "Discovery & Analysis",
      subtitle: "Understanding Your Business",
      description: "I start by conducting a comprehensive analysis of your current systems, business processes, and pain points. This deep dive helps me understand your unique requirements and identify opportunities for optimization.",
      details: [
        "Business process mapping",
        "Current system audit",
        "Stakeholder interviews",
        "Requirements gathering",
        "Gap analysis"
      ],
      duration: "1-2 weeks"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Strategy & Planning",
      subtitle: "Crafting Your Solution",
      description: "Based on the discovery phase, I develop a comprehensive strategy tailored to your business needs. This includes system architecture, integration points, and a detailed implementation roadmap.",
      details: [
        "Solution architecture design",
        "Integration planning",
        "Timeline development",
        "Resource allocation",
        "Risk assessment"
      ],
      duration: "1 week"
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Implementation",
      subtitle: "Building Your Solution",
      description: "I execute the plan with precision, setting up your Zoho environment, creating custom workflows, and integrating with your existing systems. Regular updates keep you informed throughout the process.",
      details: [
        "System configuration",
        "Custom development",
        "Data migration",
        "Integration setup",
        "Testing & validation"
      ],
      duration: "2-6 weeks"
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Launch & Training",
      subtitle: "Going Live Successfully",
      description: "I ensure a smooth transition with comprehensive training for your team, documentation, and go-live support. Your success is my priority from day one of using the new system.",
      details: [
        "User training sessions",
        "Documentation delivery",
        "Go-live support",
        "Performance monitoring",
        "Initial optimization"
      ],
      duration: "1-2 weeks"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Ongoing Support",
      subtitle: "Continuous Excellence",
      description: "My relationship doesn't end at launch. I provide ongoing support, system optimization, and strategic guidance to ensure your Zoho investment continues to deliver maximum value.",
      details: [
        "24/7 technical support",
        "Regular system reviews",
        "Performance optimization",
        "Feature updates",
        "Strategic consulting"
      ],
      duration: "Ongoing"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % processSteps.length);
      }, 4000);

      return () => clearInterval(interval);
    }
  }, [isVisible, processSteps.length]);

  // Mobile scroll to active step
  useEffect(() => {
    if (scrollContainerRef.current && window.innerWidth < 1024) {
      const container = scrollContainerRef.current;
      const stepWidth = container.scrollWidth / processSteps.length;
      container.scrollTo({
        left: stepWidth * activeStep,
        behavior: 'smooth'
      });
    }
  }, [activeStep, processSteps.length]);

  return (
    <section id="process" className="py-16 lg:py-20 bg-gray-900 mt-16 lg:mt-0" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            My Proven Process
          </h2>
          <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A systematic approach to transforming your business with Zoho solutions. 
            Every project follows this proven methodology to ensure success.
          </p>
        </div>

        {/* Desktop Process Timeline */}
        <div className="hidden lg:block mb-16">
          {/* Clean Horizontal Timeline */}
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-16 left-16 right-16 h-0.5 bg-gray-700" style={{ zIndex: -1 }}>
              <div 
                className="h-full bg-white transition-all duration-1000 ease-out"
                style={{ zIndex: -1 }}
                style={{ width: `${(activeStep / (processSteps.length - 1)) * 100}%` }}
              />
            </div>

            {/* Process Steps */}
            <div className="flex justify-between items-start relative" style={{ zIndex: 1 }}>
              {processSteps.map((step, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center cursor-pointer group max-w-xs relative"
                  style={{ zIndex: 2 }}
                  onClick={() => setActiveStep(index)}
                >
                  {/* Step Circle */}
                  <div className={`relative w-32 h-32 rounded-full border-4 flex items-center justify-center mb-6 transition-all duration-500 ${
                    index === activeStep
                      ? 'bg-white border-white text-black shadow-2xl scale-110'
                      : index < activeStep
                      ? 'bg-white/20 border-white text-white'
                      : 'bg-gray-800 border-gray-600 text-gray-400 group-hover:border-gray-500'
                  }`} style={{ zIndex: 10 }}>
                    {/* Step Number */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold" style={{ zIndex: 11 }}>
                      {index + 1}
                    </div>
                    
                    {/* Icon */}
                    <div className="transform scale-125">
                      {step.icon}
                    </div>
                    
                    {/* Active Step Pulse */}
                    {index === activeStep && (
                      <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-20" />
                    )}
                  </div>

                  {/* Step Content */}
                  <div className="text-center space-y-2">
                    <h3 className={`font-bold text-lg transition-colors duration-300 ${
                      index === activeStep ? 'text-white' : 'text-gray-300'
                    }`}>
                      {step.title}
                    </h3>
                    <p className={`text-sm transition-colors duration-300 ${
                      index === activeStep ? 'text-gray-200' : 'text-gray-400'
                    }`}>
                      {step.subtitle}
                    </p>
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                      index === activeStep 
                        ? 'bg-white text-black' 
                        : 'bg-gray-700 text-gray-400'
                    }`}>
                      {step.duration}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Process Timeline - Horizontal Scroll */}
        <div className="lg:hidden mb-16">
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {processSteps.map((step, index) => (
              <div
                key={index}
                className={`flex-shrink-0 w-64 snap-center cursor-pointer transition-all duration-500 ${
                  index === activeStep ? 'opacity-100 scale-105' : 'opacity-70'
                }`}
                onClick={() => setActiveStep(index)}
              >
                {/* Mobile Step Card */}
                <div className="bg-black/50 border border-white/10 rounded-2xl p-6 h-full">
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center transition-all duration-500 ${
                    index === activeStep 
                      ? 'bg-white text-black' 
                      : 'bg-white/10 text-white'
                  }`}>
                    {step.icon}
                  </div>
                  
                  <div className="text-center">
                    <h3 className={`font-bold text-lg mb-2 transition-colors duration-300 ${
                      index === activeStep ? 'text-white' : 'text-gray-300'
                    }`}>
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-400 mb-3">{step.subtitle}</p>
                    <span className="bg-white/10 text-white px-3 py-1 rounded-full text-xs font-medium">
                      {step.duration}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Progress Dots */}
          <div className="flex justify-center space-x-2 mt-6">
            {processSteps.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeStep 
                    ? 'bg-white w-8' 
                    : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Active Step Details */}
        <div className="bg-black/50 border border-white/10 rounded-3xl p-8 sm:p-12 transition-all duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white text-black rounded-2xl flex items-center justify-center">
                    {processSteps[activeStep].icon}
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white">
                      {processSteps[activeStep].title}
                    </h3>
                    <p className="text-gray-300 font-medium">
                      {processSteps[activeStep].subtitle}
                    </p>
                  </div>
                </div>
                
                <p className="text-lg text-gray-300 leading-relaxed">
                  {processSteps[activeStep].description}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4">Key Activities:</h4>
                <ul className="space-y-3">
                  {processSteps[activeStep].details.map((detail, index) => (
                    <li 
                      key={index}
                      className="flex items-center gap-3 text-gray-300 animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <span className="text-sm text-gray-400">Duration:</span>
                <span className="bg-white/10 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {processSteps[activeStep].duration}
                </span>
              </div>
            </div>

            {/* Visual Element */}
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-32 h-32 sm:w-48 sm:h-48 lg:w-80 lg:h-80 xl:w-96 xl:h-96 relative">
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl transform rotate-6 animate-pulse" />
                  <div className="absolute inset-0 bg-gray-800 rounded-2xl sm:rounded-3xl transform -rotate-3 shadow-2xl border border-white/10" />
                  
                  {/* Content */}
                  <div className="absolute inset-2 sm:inset-4 lg:inset-8 rounded-2xl sm:rounded-3xl bg-gray-900 border border-white/20 flex items-center justify-center overflow-hidden">
                    <div className="text-center space-y-4">
                      <div className="w-8 h-8 sm:w-12 sm:h-12 lg:w-20 lg:h-20 bg-white/10 rounded-xl lg:rounded-2xl mx-auto flex items-center justify-center">
                        <div className="text-white transform scale-75 sm:scale-100 lg:scale-150">
                          {processSteps[activeStep].icon}
                        </div>
                      </div>
                      <div className="space-y-1 sm:space-y-2">
                        <h4 className="text-white font-bold text-xs sm:text-sm lg:text-lg">
                          Step {activeStep + 1}
                        </h4>
                        <p className="text-gray-300 text-xs sm:text-sm hidden sm:block">
                          {processSteps[activeStep].title}
                        </p>
                      </div>
                    </div>
                    
                    {/* Animated Particles */}
                    <div className="absolute inset-0 overflow-hidden">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-1 sm:w-2 sm:h-2 bg-white/20 rounded-full animate-bounce"
                          style={{
                            left: `${20 + (i * 15)}%`,
                            top: `${30 + (i * 10)}%`,
                            animationDelay: `${i * 0.3}s`,
                            animationDuration: '2s'
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white text-black p-8 sm:p-12 rounded-3xl">
            <h3 className="text-2xl sm:text-3xl font-bold mb-6">
              Ready to Start Your Zoho Transformation?
            </h3>
            <p className="text-lg sm:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Let's discuss your project and create a customized plan that delivers real results for your business.
            </p>
            <button 
              onClick={() => window.open('https://bokox.pro', '_blank')}
              className="bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;