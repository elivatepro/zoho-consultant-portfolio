const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-black text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-4xl font-bold cursor-pointer logo-glow">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent animate-logo-shimmer">Elivate Pro</span>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Transforming businesses through expert Zoho implementations and strategic consulting.
            </p>
          </div>

          {/* Quick Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            {[
              { id: 'process', label: 'Process' },
              { id: 'services', label: 'Services' },
              { id: 'portfolio', label: 'Portfolio' },
              { id: 'testimonials', label: 'Testimonials' },
              { id: 'contact', label: 'Contact' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-400">
            <a href="mailto:hello@zohoconsultant.com" className="hover:text-white transition-colors">
              hello@zohoconsultant.com
            </a>
            <span className="hidden sm:inline text-gray-600">•</span>
            <span>Available Worldwide</span>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/10 pt-8 w-full">
            <p className="text-gray-500 text-xs">
              © {new Date().getFullYear()} Elivate Pro. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;