
import React from 'react';

const Newsletter: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 mb-24">
      <div className="bg-primary p-8 md:p-12 rounded-[2rem] flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="text-white text-center lg:text-left relative z-10">
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4">Subscribe to Newsletter!</h3>
          <p className="text-teal-50 max-w-md">Latest updates on dental care tips, exclusive promotions, and exciting news delivered to your inbox.</p>
        </div>

        <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-4 relative z-10">
          <input 
            className="w-full lg:w-80 px-6 py-4 rounded-xl bg-teal-900/30 border border-teal-400/30 text-white placeholder:text-teal-200/60 focus:ring-2 focus:ring-white/50 outline-none transition-all" 
            placeholder="your@email.com" 
            type="email" 
          />
          <button className="bg-slate-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-black active:scale-[0.98] transition-all whitespace-nowrap shadow-lg">
            Submit
          </button>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
