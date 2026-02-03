
import React from 'react';

const Booking: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-primary text-white overflow-hidden" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-extrabold mb-6">Book an Appointment</h2>
            <p className="text-teal-50 mb-12 max-w-lg">Schedule your visit now for personalized care in a comfortable environment. Your journey to a brighter, healthier smile begins here.</p>
            <div className="bg-teal-900/30 p-8 rounded-2xl border border-teal-500/20">
              <h4 className="font-bold text-xl mb-6">Our Working Hours</h4>
              <div className="space-y-4">
                {[
                  { day: "Monday", hours: "08:00 - 18:00" },
                  { day: "Tuesday", hours: "08:00 - 18:00" },
                  { day: "Wednesday", hours: "08:00 - 18:00" },
                  { day: "Thursday", hours: "08:00 - 18:00" },
                  { day: "Friday", hours: "08:00 - 18:00" },
                  { day: "Sunday", hours: "Closed", special: true }
                ].map((item, i) => (
                  <div key={i} className={`flex justify-between pb-2 ${i < 5 ? 'border-b border-teal-500/20' : ''} ${item.special ? 'text-teal-300' : ''}`}>
                    <span>{item.day}</span>
                    <span>{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
            <div className="relative bg-white p-4 rounded-[2rem] shadow-2xl overflow-hidden group">
              <img 
                alt="Consultation room" 
                className="rounded-2xl transition-transform duration-700 group-hover:scale-105 w-full h-[500px] object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4Mn3NEU66Y1yUGFQOfIYR_v9Zf91ngjn3ARXTqe2fn-njWfUUN1Y66jz6ugAxn22jZ4OiKodrRTC_6oYOsep30oLP_jlA2IZWNrXsl_WDSn-h5MB-PCjPeujy58Z_uKcSrHDnunJ4hov0IxsaW0zDnewFzBeUdqkjRIyeSnnXzjSts8AEcbI752ooXDtN6TAZEfXRaor5XkbmvFt6W_yOjMveU1MCaRDLtOipnHgd0R6JkLfWTcCFdpnoGNO-NAwBqd2ygkB6WA" 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold shadow-2xl hover:bg-secondary transition-colors hover:scale-105 transition-all">Book an Appointment</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
