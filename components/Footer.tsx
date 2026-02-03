
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-white pt-20 pb-10 px-4 border-t border-teal-700">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-white text-3xl">medical_services</span>
              <span className="text-2xl font-extrabold tracking-tight text-white">VerveDent</span>
            </div>
            <p className="text-sm text-teal-50 mb-8 max-w-sm">
              Premium dental care in the heart of the city. We combine luxury comfort with clinical excellence for your best smile ever.
            </p>
            
            {/* Social Media Links */}
            <div className="flex items-center gap-4 mb-8">
              <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full border border-teal-500/50 flex items-center justify-center hover:bg-white hover:text-secondary transition-all duration-300">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3l-.5 3H13v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>
              </a>
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full border border-teal-500/50 flex items-center justify-center hover:bg-white hover:text-secondary transition-all duration-300">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441c.795 0 1.439-.645 1.439-1.441s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" aria-label="X (Twitter)" className="w-10 h-10 rounded-full border border-teal-500/50 flex items-center justify-center hover:bg-white hover:text-secondary transition-all duration-300">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full border border-teal-500/50 flex items-center justify-center hover:bg-white hover:text-secondary transition-all duration-300">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>

            <div className="rounded-2xl overflow-hidden h-48 w-full relative group border border-teal-600 shadow-xl">
              <iframe 
                title="Office Location"
                allowFullScreen={true} 
                className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500" 
                loading="lazy" 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.215904506507!2d2.298910476831341!3d48.87311540037326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66f9479b1836f%3A0xf639a04a559e2a8!2sChamps-%C3%89lys%C3%A9es!5e0!3m2!1sen!2sfr!4v1700000000000!5m2!1sen!2sfr"
              ></iframe>
              <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur-sm p-2 rounded-lg flex items-center gap-2 shadow-lg">
                <span className="material-symbols-outlined text-primary text-sm">location_on</span>
                <span className="text-[10px] text-slate-900 font-bold uppercase truncate">123 Rue du Sourire, Paris</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <h5 className="text-white font-bold mb-6 uppercase text-xs tracking-widest border-l-2 border-teal-400 pl-3">Quick Links</h5>
              <ul className="space-y-4 text-sm font-medium">
                {['About', 'Services', 'Team', 'Pricing', 'Contact'].map((link) => (
                  <li key={link}><a className="text-teal-50 hover:text-white transition-colors flex items-center gap-2" href={`#${link.toLowerCase()}`}><span className="material-symbols-outlined text-[10px]">arrow_forward</span> {link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-white font-bold mb-6 uppercase text-xs tracking-widest border-l-2 border-red-400 pl-3">Emergency</h5>
              <ul className="space-y-4 text-sm font-medium">
                {['Acute Toothache', 'Broken Tooth', 'Lost Crown', 'Gum Bleeding'].map((item) => (
                  <li key={item} className="flex items-start gap-2 group cursor-default">
                    <span className="material-symbols-outlined text-red-300 text-sm mt-0.5">motion_sensor_alert</span>
                    <span className="text-teal-50 group-hover:text-white transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-4 bg-teal-900/40 p-8 rounded-3xl border border-teal-700/50">
            <h5 className="text-white font-bold mb-6 uppercase text-xs tracking-widest flex items-center gap-2">
              <span className="material-symbols-outlined text-teal-400">schedule</span> Office Hours
            </h5>
            <div className="space-y-3 mb-8">
              <div className="flex justify-between text-xs pb-2 border-b border-teal-800">
                <span className="text-teal-200">Mon - Fri</span>
                <span className="text-white font-bold tracking-tight">08:00 AM - 06:00 PM</span>
              </div>
              <div className="flex justify-between text-xs pb-2 border-b border-teal-800">
                <span className="text-teal-200">Saturday</span>
                <span className="text-white font-bold tracking-tight">09:00 AM - 02:00 PM</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-teal-200">Sunday</span>
                <span className="text-teal-400 font-bold tracking-tight uppercase">Emergency Only</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <a className="w-full py-4 bg-white text-secondary text-center font-bold rounded-xl hover:bg-teal-50 transition-all shadow-lg flex items-center justify-center gap-2" href="#contact">
                <span className="material-symbols-outlined text-lg">calendar_month</span>
                Book Appointment
              </a>
              <p className="text-[10px] text-center text-teal-300 italic mt-2">Instant online confirmation available.</p>
            </div>
          </div>
        </div>
        <div className="border-t border-teal-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p className="text-teal-100">© 2024 VerveDent Dental Group. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a className="text-teal-100 hover:text-white transition-colors" href="#privacy">Privacy Policy</a>
            <a className="text-teal-100 hover:text-white transition-colors" href="#terms">Terms</a>
            <div className="h-4 w-[1px] bg-teal-800"></div>
            <span className="flex items-center gap-1 text-teal-100">Made with <span className="text-red-400">❤️</span> in Paris</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
