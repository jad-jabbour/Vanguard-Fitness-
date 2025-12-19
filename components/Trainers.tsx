
import React from 'react';
import { TRAINERS } from '../constants';

const Trainers: React.FC = () => {
  return (
    <section id="trainers" className="py-24 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Master Trainers</h2>
            <p className="text-gray-400">Our world-class coaching staff is here to ensure you reach your goals safely and efficiently.</p>
          </div>
          <div className="w-24 h-1 bg-gym-accent hidden md:block mb-4" />
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {TRAINERS.map((trainer) => (
            <div key={trainer.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden mb-6">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gym-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-2xl font-bold mb-1 group-hover:text-gym-accent transition-colors">{trainer.name}</h3>
              <p className="text-gym-accent font-oswald text-sm mb-4">{trainer.specialty}</p>
              <p className="text-gray-400 text-sm italic">"{trainer.bio}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
