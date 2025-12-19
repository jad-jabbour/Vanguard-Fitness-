
import React from 'react';
import { PRICING } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-gym-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Membership Plans</h2>
          <p className="text-gray-400">No hidden fees, cancel anytime. Choose your path to greatness.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {PRICING.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative p-10 border transition-all duration-300 ${
                plan.isPopular 
                  ? 'border-gym-accent bg-zinc-900 scale-105 z-10 shadow-2xl shadow-gym-accent/10' 
                  : 'border-white/10 bg-black hover:border-white/30'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gym-accent text-black px-4 py-1 text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className="text-gray-400">/mo</span>
              </div>
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <svg className="w-5 h-5 text-gym-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 font-bold uppercase tracking-widest transition-all ${
                plan.isPopular 
                  ? 'bg-gym-accent text-black hover:bg-white' 
                  : 'bg-white text-black hover:bg-gym-accent'
              }`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
