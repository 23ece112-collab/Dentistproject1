
import React, { useState } from 'react';
import { TEAM } from '../constants';

const Team: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  // Show only 4 members by default, or all if toggled
  const displayedTeam = showAll ? TEAM : TEAM.slice(0, 4);

  return (
    <section className="py-24 px-4 bg-slate-50 dark:bg-muted-dark" id="team">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Meet Us</span>
        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Our Passionate Team</h2>
        <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400">
          Our dedicated team is at the heart of Verve. We are a group of highly qualified professionals committed to providing exceptional care for your dental health.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-4 md:gap-x-12">
        {displayedTeam.map((member, i) => (
          <div key={i} className="text-center group">
            <div className="relative inline-block mb-4">
              <div className="absolute inset-0 bg-primary/20 rounded-full scale-105 blur-md group-hover:scale-110 transition-transform"></div>
              <img 
                alt={member.name} 
                className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-48 md:h-48 object-cover rounded-full border-2 md:border-4 border-white dark:border-slate-800 mx-auto transition-transform duration-500 group-hover:scale-[1.02]" 
                src={member.image} 
              />
            </div>
            <h3 className="text-base md:text-xl font-bold dark:text-white leading-tight px-2">{member.name}</h3>
            <p className="text-primary font-medium text-xs md:text-sm mb-3">{member.role}</p>
            <div className="flex justify-center gap-3 md:gap-4 text-slate-400">
              <a className="hover:text-primary transition-colors" href={member.email}>
                <span className="material-symbols-outlined text-lg md:text-2xl">alternate_email</span>
              </a>
              <a className="hover:text-primary transition-colors" href={member.link}>
                <span className="material-symbols-outlined text-lg md:text-2xl">link</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {!showAll && TEAM.length > 4 && (
        <div className="mt-16 text-center">
          <button 
            onClick={() => setShowAll(true)}
            className="inline-flex items-center gap-2 px-8 py-3 bg-white dark:bg-slate-800 text-primary font-bold rounded-full border-2 border-primary hover:bg-primary hover:text-white transition-all shadow-lg active:scale-95"
          >
            See More Team Members
            <span className="material-symbols-outlined">expand_more</span>
          </button>
        </div>
      )}

      {showAll && (
        <div className="mt-16 text-center">
          <button 
            onClick={() => setShowAll(false)}
            className="inline-flex items-center gap-2 px-8 py-3 text-slate-500 dark:text-slate-400 font-bold hover:text-primary transition-colors"
          >
            Show Less
            <span className="material-symbols-outlined">expand_less</span>
          </button>
        </div>
      )}
    </section>
  );
};

export default Team;
