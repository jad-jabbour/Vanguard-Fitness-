
import React from 'react';
import { HOURS } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Full Name</label>
                  <input type="text" className="w-full bg-zinc-900 border border-white/10 px-4 py-3 text-white focus:border-gym-accent outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Email Address</label>
                  <input type="email" className="w-full bg-zinc-900 border border-white/10 px-4 py-3 text-white focus:border-gym-accent outline-none transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Subject</label>
                <select className="w-full bg-zinc-900 border border-white/10 px-4 py-3 text-white focus:border-gym-accent outline-none transition-colors">
                  <option>Membership Inquiry</option>
                  <option>Personal Training</option>
                  <option>Corporate Partnership</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Message</label>
                <textarea className="w-full bg-zinc-900 border border-white/10 px-4 py-3 text-white focus:border-gym-accent outline-none transition-colors h-32" placeholder="Tell us how we can help..."></textarea>
              </div>
              <button className="bg-gym-accent text-black px-12 py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors">
                Send Message
              </button>
            </form>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-8">Location & Hours</h2>
            <div className="space-y-8">
              <div>
                <p className="text-gym-accent font-oswald text-xl mb-2 italic">Main Campus</p>
                <p className="text-gray-400">123 Fitness Ave, Iron District<br />Los Angeles, CA 90210</p>
              </div>
              
              <div className="bg-zinc-900 p-8 border border-white/5">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gym-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Operating Hours
                </h3>
                <div className="space-y-4">
                  {HOURS.map((h, i) => (
                    <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0 last:pb-0">
                      <span className="text-gray-300 font-medium">{h.day}</span>
                      <span className="text-white font-bold">{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2 uppercase font-bold tracking-widest">Phone</p>
                <p className="text-2xl font-bold text-white">+1 (555) 000-FITNESS</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
