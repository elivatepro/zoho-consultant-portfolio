import { useState, useEffect } from 'react';
import { Shield } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Process from './components/Process';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/admin/AdminPanel';
import ZohoFormPopup from './components/ZohoFormPopup';

function App() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Simple admin authentication (in production, use proper auth)
  const ADMIN_PASSWORD = 'ZohoAdmin2024!';

  useEffect(() => {
    // Check if user is trying to access admin panel via URL hash
    if (window.location.hash === '#admin') {
      setShowPasswordPrompt(true);
    }

    // Listen for keyboard shortcut (Ctrl/Cmd + Shift + A)
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        setShowPasswordPrompt(true);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setShowAdmin(true);
      setShowPasswordPrompt(false);
      setAdminPassword('');
      window.location.hash = 'admin';
    } else {
      alert('Incorrect password');
      setAdminPassword('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowAdmin(false);
    window.location.hash = '';
  };

  // Admin Panel View
  if (showAdmin && isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900">
        <div className="bg-gray-800 shadow-sm border-b border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-green-600" />
                <span className="font-semibold text-white">Admin Panel</span>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowAdmin(false)}
                  className="text-gray-300 hover:text-white font-medium"
                >
                  View Site
                </button>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
        <AdminPanel />
      </div>
    );
  }

  // Password Prompt Modal
  if (showPasswordPrompt && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 max-w-md w-full shadow-xl">
          <div className="text-center mb-6">
            <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white">Admin Access</h2>
            <p className="text-gray-300 mt-2">Enter admin password to manage portfolio</p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-white focus:border-white"
                autoFocus
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPasswordPrompt(false);
                  setAdminPassword('');
                  window.location.hash = '';
                }}
                className="flex-1 border border-gray-600 text-gray-300 py-3 rounded-xl font-semibold hover:bg-gray-700 transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          </form>

          <div className="mt-6 text-center text-sm text-gray-400">
            <p>💡 Hint: Use <kbd className="bg-gray-700 text-gray-300 px-2 py-1 rounded">Ctrl+Shift+A</kbd> shortcut</p>
          </div>
        </div>
      </div>
    );
  }

  // Main Website
  return (
    <div className="min-h-screen bg-black">
      <Header onGetQuoteClick={() => setIsFormOpen(true)} />
      <Hero />
      <Process />
      <Services />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />

      {/* Hidden Admin Access Button */}
      <button
        onClick={() => setShowPasswordPrompt(true)}
        className="fixed bottom-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-full opacity-20 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
        title="Admin Access (Ctrl+Shift+A)"
      >
        <Shield className="w-5 h-5" />
      </button>

      <ZohoFormPopup isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
}

export default App;