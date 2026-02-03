
import React from 'react';
import { GENERAL_SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div id="services">
      <section className="py-24 px-4 bg-white dark:bg-background-dark">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Services</span>
              <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-6">General & Cosmetic Dentistry</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-10">Transform your smile with our General & Cosmetic Dentistry services. From routine exams to smile makeovers, our expert team ensures comprehensive care for a confident and radiant smile.</p>
              <div className="grid sm:grid-cols-2 gap-8 mb-10">
                {GENERAL_SERVICES.map((service, i) => (
                  <div key={i}>
                    <h4 className="font-bold mb-2 dark:text-white">{service.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{service.description}</p>
                  </div>
                ))}
              </div>
              <a className="inline-block px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-secondary transition-colors" href="#pricing">View Pricing</a>
            </div>
            <div className="relative">
              <img 
                alt="Patient getting dental care" 
                className="rounded-[2rem] shadow-2xl w-full" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSBiCjvPCa0tjlRnhK6UYdN3VCumKw_RfrFTfDlqZjg30bBwg0-r13UJSwbsaWOufwoD1DoOQ2BWmClGHR4s740m0fmTFqVyulGD-xDHRccq8MFxfxBmPQemSnIfy7cFmon3GQNu7hMrp-S4JIYr2TeQHoDl3zMyyf6vjDWSrb1UeitimjA-5-bGeETCTrhmE08ps_r4xSoT4uuBbn6fMtZzc4E4Xp1KRHgatBebkKYFMQIYoVYi3rpcSYDolhB9vZz0DoB2fMHg" 
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-muted-light dark:bg-muted-dark/50">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Specialized</span>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Specialized & Preventive Care</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400">Expert care for complex needs and long-term dental health maintenance.</p>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <ServiceCard 
            icon="vaccines" 
            title="Restorative & Surgical Services" 
            items={["Restorative Dentistry", "Oral Surgery"]} 
          />
          <ServiceCard 
            icon="grid_view" 
            title="Specialized Treatments" 
            items={["Traditional Braces", "Invisalign Clear Aligners", "Post-Treatment Care"]} 
          />
          <ServiceCard 
            icon="mood" 
            title="Comfort and Emergency" 
            items={["Sedation Dentistry", "TMJ/TMD Treatment", "Emergency Dentistry"]} 
          />
        </div>
        <div className="text-center mt-12">
          <a className="px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-white transition-all" href="#pricing">View Full Pricing</a>
        </div>
      </section>
    </div>
  );
};

const ServiceCard: React.FC<{ icon: string, title: string, items: string[] }> = ({ icon, title, items }) => (
  <div className="p-8 bg-white dark:bg-background-dark rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-800 text-center flex flex-col items-center">
    <div className="w-16 h-16 bg-teal-50 dark:bg-teal-900/20 rounded-full flex items-center justify-center mb-6">
      <span className="material-symbols-outlined text-primary text-3xl">{icon}</span>
    </div>
    <h3 className="text-xl font-bold mb-4 dark:text-white">{title}</h3>
    <ul className="text-slate-500 dark:text-slate-400 space-y-2 mb-4 text-sm w-full">
      {items.map((item, i) => (
        <li key={i} className="flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-[10px] text-primary">check_circle</span> {item}
        </li>
      ))}
    </ul>
  </div>
);

export default Services;
