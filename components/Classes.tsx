
import React from 'react';
import { CLASSES } from '../constants';

const Classes: React.FC = () => {
  return (
    <section id="classes" className="py-24 bg-gym-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Class Schedule</h2>
          <div className="w-24 h-1 bg-gym-accent mx-auto" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {CLASSES.map((item) => (
            <div 
              key={item.id}
              className="bg-zinc-900 border border-white/5 p-6 hover:border-gym-accent/50 transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-2">
                <span className={`text-[10px] px-2 py-1 uppercase font-bold tracking-widest ${
                  item.intensity === 'High' ? 'bg-red-600' : 
                  item.intensity === 'Medium' ? 'bg-orange-600' : 'bg-green-600'
                }`}>
                  {item.intensity} Intensity
                </span>
              </div>
              <p className="text-gym-accent font-oswald mb-1">{item.time}</p>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 8v4l3 3" /></svg>
                  {item.duration}
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  {item.trainer}
                </p>
              </div>
              <button className="mt-6 w-full py-2 border border-white/20 hover:bg-gym-accent hover:text-black hover:border-gym-accent transition-all font-bold uppercase text-xs">
                Book Spot
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Classes;
