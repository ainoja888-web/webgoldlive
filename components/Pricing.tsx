
import React from 'react';
import { PRICING } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="tarifas" className="py-24 px-6 bg-[#080808]">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="font-syncopate text-2xl md:text-3xl font-bold mb-4 tracking-wider">TARIFAS</h2>
        <div className="w-20 h-1 gold-bg mx-auto mb-16 opacity-50"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING.map((plan, idx) => (
            <div 
              key={idx} 
              className="dark-card p-10 rounded-2xl border border-[#d4af37]/10 hover:border-[#d4af37] transition-all duration-500 group transform hover:-translate-y-2"
            >
              <h3 className="font-syncopate text-[0.65rem] md:text-[0.75rem] tracking-[4px] text-white/50 mb-8 uppercase">
                {plan.name}
              </h3>
              <div className="text-4xl md:text-5xl font-black text-[#d4af37] mb-2 flex items-baseline justify-center">
                {plan.price.split('€')[0]}
                <span className="text-xl">€</span>
              </div>
              <p className="text-white/30 text-xs font-bold uppercase tracking-widest">
                {plan.period}
              </p>
              
              <div className="mt-10 pt-10 border-t border-white/5">
                <button className="w-full py-3 px-6 rounded border border-[#d4af37]/40 text-[#d4af37] text-[0.65rem] font-bold uppercase tracking-[2px] group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-300">
                  Inscribirse ahora
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
