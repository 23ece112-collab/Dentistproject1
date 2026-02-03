
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Team from './components/Team';
import Services from './components/Services';
import Booking from './components/Booking';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import AssistantFab from './components/AssistantFab';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Team />
        <Services />
        <Booking />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />
      
      {/* Floating Theme Toggle */}
      <button 
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="fixed bottom-24 right-6 bg-white dark:bg-slate-800 text-slate-800 dark:text-white p-3 rounded-full shadow-lg border border-slate-200 dark:border-slate-700 hover:scale-110 transition-all z-[9998]"
        title="Toggle Theme"
      >
        <span className="material-symbols-outlined">
          {isDarkMode ? 'light_mode' : 'dark_mode'}
        </span>
      </button>

      {/* AI Assistant FAB */}
      <AssistantFab />
    </div>
  );
};

export default App;
