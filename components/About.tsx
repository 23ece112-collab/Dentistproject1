
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-24 px-4 overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            <img 
              alt="Modern dental clinic interior" 
              className="rounded-[2rem] shadow-2xl relative z-10 w-full object-cover aspect-[4/3]" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5hPITP4M-_0zt8CTakJ308arMefmANQvNvx6SNGVRbIes7_ZcwbCdtGSHFqW5hMd7xme3Osrv2Qvzxg4S0WjXIrfMgdADXk_Ic5_gyZ159eJqNvTxCvDBTYc8wRUvFfKquFTVhe7-yiGHSasQ34JqxhxmOlvTK7LAj9aKazAM0yfLuGJHd1RaKRf9u7h9ZUhijkMSbsXqceZTKNKLq5fGwP_Wwh9lsjFMpnv7r5xCOS3eYUfTm--Vsm9kD2z3EuvXqNfdWNLbnQ" 
            />
            <div className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 bg-primary p-6 md:p-8 rounded-2xl text-white shadow-xl z-20">
              <p className="text-4xl md:text-5xl font-extrabold">20+</p>
              <p className="text-xs uppercase tracking-widest opacity-80 font-bold">Years Excellence</p>
            </div>
          </div>
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">About Us</span>
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-6">Our Dental Clinic</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
              At Verve, we are passionate about providing exceptional stomatology care in a warm and welcoming environment. We combine cutting-edge technology with a human touch to ensure your visit is stress-free.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              <div className="flex flex-col gap-2">
                <span className="material-symbols-outlined text-primary text-4xl">workspace_premium</span>
                <h4 className="font-bold text-lg dark:text-white">Years of Excellence</h4>
                <p className="text-sm text-slate-500">Established in 2003, VerveDent has been providing top dental care.</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="material-symbols-outlined text-primary text-4xl">thumb_up</span>
                <h4 className="font-bold text-lg dark:text-white">100% Satisfied Patients</h4>
                <p className="text-sm text-slate-500">Over 10,000 satisfied patients have entrusted their smiles to VerveDent.</p>
              </div>
            </div>
            <a className="inline-flex items-center gap-2 font-bold text-primary hover:gap-4 transition-all" href="#team">
              More about Us <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
