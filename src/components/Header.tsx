import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onGetQuoteClick: () => void;
}

const Header = ({ onGetQuoteClick }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'process', label: 'My Process' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = navItems.map(item => ({
        id: item.id,
        element: document.getElementById(item.id)
      }));

      const currentSection = sections.find(section => {
        if (section.element) {
          const rect = section.element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 w-full backdrop-blur-md z-50 transition-all duration-500 ${
      scrolled ? 'bg-black/90 border-b border-white/10' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <div
              className="text-3xl font-bold cursor-pointer transition-all duration-300 tracking-tight logo-glow"
              onClick={() => scrollToSection('hero')}
            >
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent animate-logo-shimmer">Elivate Pro</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-5 py-2.5 text-sm font-medium transition-all duration-300 relative rounded-full ${
                  activeSection === item.id 
                    ? 'text-black bg-white shadow-lg' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                } backdrop-blur-sm border border-white/10`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            onClick={onGetQuoteClick}
            className="hidden lg:flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Get Quote
          </button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2.5 rounded-full hover:bg-white/10 transition-colors duration-200 border border-white/20"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-black/95 backdrop-blur-md border-b border-white/10 shadow-2xl rounded-b-2xl mx-4">
            <nav className="flex flex-col py-6 px-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-3 text-left text-base font-medium transition-all duration-200 rounded-xl ${
                    activeSection === item.id 
                      ? 'text-black bg-white' 
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  onGetQuoteClick();
                  setIsMenuOpen(false);
                }}
                className="mx-4 mt-4 bg-white text-black px-6 py-3 rounded-full text-base font-semibold hover:bg-gray-100 transition-colors duration-300 text-center"
              >
                Get Quote
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;