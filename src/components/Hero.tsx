import { ArrowDown, Play } from 'lucide-react';
import { useState, useEffect } from 'react';
import { initializeCal } from '../lib/cal';

const Hero = () => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typeSpeed, setTypeSpeed] = useState(150);

  const zohoApps = [
    'Zoho CRM',
    'Zoho Creator',
    'Zoho Flow',
    'Zoho Analytics',
    'Zoho Books',
    'Zoho Campaigns',
    'Zoho Desk',
    'Zoho Projects',
    'Zoho One',
    'Zoho Solutions'
  ];

  useEffect(() => {
    const handleTyping = () => {
      const current = zohoApps[currentIndex];
      
      if (isDeleting) {
        setCurrentText(current.substring(0, currentText.length - 1));
        setTypeSpeed(75);
      } else {
        setCurrentText(current.substring(0, currentText.length + 1));
        setTypeSpeed(150);
      }

      if (!isDeleting && currentText === current) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % zohoApps.length);
      }
    };

    const timer = setTimeout(handleTyping, typeSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentIndex, typeSpeed, zohoApps]);

  useEffect(() => {
    initializeCal();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden pt-24 lg:pt-0">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-300 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10 py-12 lg:py-20">
        {/* Text Content */}
        <div className="text-center lg:text-left space-y-8 mb-16 lg:mb-0">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="bg-white/10 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full animate-fade-in border border-white/20">
                ✨ Expert Zoho Consultant
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
              <span className="block animate-fade-in-up">Transforming</span>
              <span className="block animate-fade-in-up animation-delay-200">Businesses with</span>
              <span className="block animate-fade-in-up animation-delay-400 min-h-[1.2em] text-center lg:text-left">
                <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent font-extrabold drop-shadow-[0_0_15px_rgba(147,197,253,0.5)]">
                  {currentText}
                  <span className="inline-block w-1 h-[0.8em] bg-gradient-to-t from-blue-400 to-purple-500 ml-2 animate-pulse"></span>
                </span>
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-gray-300 max-w-2xl animate-fade-in-up animation-delay-600 leading-relaxed">
              I help businesses streamline operations, automate processes, and scale efficiently with custom Zoho implementations, integrations, and strategic consulting.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-800">
            <button
              onClick={() => window.open('https://bokox.pro', '_blank')}
              className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 shadow-xl text-base"
            >
              View My Work
              <Play size={18} />
            </button>
            <button
              data-cal-namespace="zoho"
              data-cal-link="bokox/zoho"
              data-cal-config='{"layout":"month_view","theme":"dark"}'
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 text-base"
            >
              Let's Talk
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 lg:gap-8 pt-8 animate-fade-in-up animation-delay-1000">
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white">50+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white">3+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white">100%</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Client Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative animate-fade-in-up animation-delay-400">
            <div className="w-full max-w-sm lg:w-auto lg:h-auto lg:max-w-lg relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-cyan-400 to-blue-600 rounded-3xl transform rotate-6 animate-glow-pulse"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 rounded-3xl blur-xl animate-glow-rotate"></div>
              <div className="absolute inset-0 bg-gray-900 rounded-3xl transform -rotate-3 shadow-2xl border border-cyan-400/30"></div>
              <div className="relative m-4 rounded-3xl overflow-hidden shadow-xl border-2 border-cyan-400/50 shadow-cyan-500/50">
                <img
                  src="/IMG_20250918_093340.jpg"
                  alt="Zoho Consultant"
                  className="w-full h-auto object-contain transform hover:scale-110 transition-transform duration-500 animate-subtle-float"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToSection('process')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover:scale-110 transition-transform duration-300 hidden lg:block"
      >
        <div className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-300">
          <span className="text-sm font-medium mb-2">Scroll Down</span>
          <ArrowDown size={24} />
        </div>
      </button>
    </section>
  );
};

export default Hero;