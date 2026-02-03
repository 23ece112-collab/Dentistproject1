
import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="relative min-h-[90vh] flex items-start pt-32 md:pt-48 pb-20 overflow-hidden bg-muted-light dark:bg-background-dark">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Beautiful healthy smile" 
          className="w-full h-full object-cover object-[65%_center] lg:object-center" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuArxxDZNX9bTBnpOUhdzymLrcz1oee3Nb2F03bONIIQ12TBKFj2YlQ1vyRejGT88LtPX46YCLOzeU08irMo6EdeGa-onzBMhePlReOOHI28d4D9jbrY7yVUgbr7LR78NNpPzTlzP9fzr6K1foCVmDDp5KW97STCj2b-aa-WMx-dT6I1cDPGkTe_wkNgeSuDbZzS6L_1HIBre6_3XlfovHJQqe8BrkJI90r-Hdoq4Gj3nW5y3iCaYfXixt1ijvw9pcR698o4Rr-xsw" 
        />
        <div className="absolute inset-0 hero-split-overlay hidden lg:block"></div>
        <div className="absolute inset-0 bg-white/60 lg:hidden dark:bg-background-dark/70"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs md:text-sm font-bold tracking-[0.2em] text-[#008080] uppercase bg-[#e6f2f2] dark:bg-teal-900/40 rounded-full border border-teal-100 dark:border-teal-800">
            Modern Dental Care
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-[#1a202c] dark:text-white mb-6 leading-[1.05] tracking-tight">
            Your Smile, <br/>
            Our <span className="text-[#008080] italic font-serif">Passion</span>.
          </h1>
          <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 mb-10 leading-relaxed max-w-lg">
            Experience world-class dental care in a state-of-the-art facility designed for your comfort and lasting confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a className="w-full sm:w-auto px-8 py-5 bg-[#008080] text-white font-bold rounded-2xl shadow-xl shadow-teal-900/10 hover:bg-[#006666] active:scale-[0.98] transition-all text-center text-lg" href="#contact">
              Book Free Consultation
            </a>
            <a className="w-full sm:w-auto px-8 py-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold rounded-2xl hover:bg-slate-50 active:scale-[0.98] transition-all text-center shadow-sm text-lg" href="#services">
              View All Services
            </a>
          </div>
          <div className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <img key={i} alt="Patient" className="w-10 h-10 rounded-full border-2 border-white dark:border-background-dark object-cover" src={`https://i.pravatar.cc/100?u=dent${i}`} />
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-background-dark bg-[#008080] flex items-center justify-center text-white text-[10px] font-bold">+</div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
              Joined by <span className="text-slate-900 dark:text-white font-bold underline decoration-[#008080] decoration-2 underline-offset-4">10,000+</span> happy patients
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
