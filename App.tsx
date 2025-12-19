
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Classes from './components/Classes';
import Trainers from './components/Trainers';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Assistant from './components/Assistant';
import LoginModal from './components/LoginModal';

const App: React.FC = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="relative min-h-screen">
      <Header onLoginClick={() => setShowLogin(true)} />
      
      <main>
        <Hero />
        
        {/* Statistics Bar */}
        <div className="bg-gym-accent py-12 relative z-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-black font-oswald">5000+</p>
              <p className="text-black/60 text-xs uppercase font-bold tracking-widest">Active Members</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-black font-oswald">50+</p>
              <p className="text-black/60 text-xs uppercase font-bold tracking-widest">Certified Trainers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-black font-oswald">12</p>
              <p className="text-black/60 text-xs uppercase font-bold tracking-widest">Elite Facilities</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-black font-oswald">24/7</p>
              <p className="text-black/60 text-xs uppercase font-bold tracking-widest">Lounge Access</p>
            </div>
          </div>
          {/* Moving decorative text background */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[150px] font-black text-black/5 whitespace-nowrap pointer-events-none select-none italic">
            STRONGER EVERY DAY • PUSH YOUR LIMITS • NO EXCUSES • 
          </div>
        </div>

        <Classes />
        <Trainers />
        <Pricing />
        <Contact />
      </main>

      <Footer />
      
      {/* Interactive Elements */}
      <Assistant />
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      
      {/* Floating CTA for Mobile */}
      <div className="md:hidden fixed bottom-6 left-6 z-50">
        <button 
          onClick={() => setShowLogin(true)}
          className="bg-white text-black px-6 py-3 rounded-full font-bold shadow-xl border-2 border-gym-accent hover:scale-105 active:scale-95 transition-all text-sm uppercase"
        >
          Free Pass
        </button>
      </div>
    </div>
  );
};

export default App;
