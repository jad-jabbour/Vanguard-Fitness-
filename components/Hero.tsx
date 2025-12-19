
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/gymhero/1920/1080"
          alt="Gym Hero"
          className="w-full h-full object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gym-dark via-transparent to-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          <h1 className="text-6xl md:text-8xl font-bold leading-none mb-6">
            Evolve <br />
            <span className="text-gym-accent">Beyond Limits</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-xl">
            Elite equipment, expert trainers, and a community of high-performers. Your transformation starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#pricing"
              className="bg-gym-accent text-black px-10 py-4 rounded-none font-bold text-lg text-center hover:bg-white transition-colors"
            >
              Start Your Trial
            </a>
            <a
              href="#classes"
              className="border-2 border-white text-white px-10 py-4 rounded-none font-bold text-lg text-center hover:bg-white hover:text-black transition-all"
            >
              View Classes
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
