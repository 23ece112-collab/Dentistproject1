
import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Team', href: '#team' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-7xl">
      <nav className="bg-white/80 dark:bg-background-dark/80 backdrop-blur-lg border border-slate-200/60 dark:border-slate-800/60 rounded-full px-6 md:px-8 shadow-xl shadow-slate-200/20 dark:shadow-none transition-all duration-300 relative">
        <div className="flex justify-between items-center h-16 md:h-20">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-2xl md:text-3xl font-bold">medical_services</span>
            <span className="text-xl md:text-2xl font-extrabold tracking-tight text-primary">VerveDent</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-700 dark:text-slate-200">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                className="hover:text-primary transition-colors py-2" 
                href={link.href}
              >
                {link.name}
              </a>
            ))}
            <a 
              className="px-6 py-2.5 bg-primary text-white rounded-full hover:bg-secondary transition-all shadow-md shadow-teal-500/10 active:scale-95" 
              href="#contact"
            >
              Book Now
            </a>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            onClick={toggleMenu}
            className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors flex items-center justify-center focus:outline-none"
            aria-label="Toggle navigation"
          >
            <span className="material-symbols-outlined">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        <div 
          className={`absolute top-[calc(100%+12px)] left-0 right-0 bg-white/95 dark:bg-background-dark/95 backdrop-blur-xl border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-6 shadow-2xl transition-all duration-300 origin-top md:hidden ${
            isMenuOpen 
              ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
              : 'opacity-0 scale-95 -translate-y-4 pointer-events-none'
          }`}
        >
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-bold text-slate-800 dark:text-white hover:text-primary transition-colors flex items-center justify-between group"
              >
                {link.name}
                <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
              </a>
            ))}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <a 
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full text-center py-4 bg-primary text-white font-bold rounded-2xl hover:bg-secondary active:scale-[0.98] transition-all shadow-lg shadow-teal-500/20"
              >
                Book Appointment Now
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
