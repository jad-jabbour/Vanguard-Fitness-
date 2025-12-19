
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gym-dark py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold font-oswald tracking-tighter italic">
              VANGUARD<span className="text-gym-accent">FITNESS</span>
            </span>
            <p className="text-gray-500 text-xs mt-2 uppercase tracking-widest">Master your destiny.</p>
          </div>
          
          <div className="flex gap-8 text-gray-400 text-sm">
            <a href="#" className="hover:text-gym-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gym-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gym-accent transition-colors">Cookie Settings</a>
          </div>

          <div className="flex gap-4">
            {['Instagram', 'Twitter', 'YouTube'].map((social) => (
              <a 
                key={social} 
                href="#" 
                className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-gym-accent hover:border-gym-accent hover:text-black transition-all"
              >
                <span className="sr-only">{social}</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                </svg>
              </a>
            ))}
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-xs">
          © {new Date().getFullYear()} Vanguard Fitness Elite Clubs. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
