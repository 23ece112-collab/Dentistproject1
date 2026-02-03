
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-white dark:bg-background-dark">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Testimonials</span>
        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4 text-center">Kind Words From Our Patients</h2>
        <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400">Discover the stories of smiles transformed and lives touched by our valued patients. Your satisfaction is our greatest achievement.</p>
      </div>
      <div className="max-w-3xl mx-auto text-center">
        <div className="relative bg-muted-light dark:bg-muted-dark p-12 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <span className="material-symbols-outlined text-primary text-6xl mb-6">format_quote</span>
          <p className="text-xl text-slate-700 dark:text-slate-300 italic mb-8">"{TESTIMONIALS[0].text}"</p>
          <div className="flex flex-col items-center">
            <img alt={TESTIMONIALS[0].author} className="w-16 h-16 rounded-full border-2 border-primary mb-4" src={TESTIMONIALS[0].image} />
            <h5 className="font-bold dark:text-white">{TESTIMONIALS[0].author}</h5>
            <p className="text-sm text-slate-500">{TESTIMONIALS[0].role}</p>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700"></span>
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
