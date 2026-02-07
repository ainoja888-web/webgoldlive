
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070" 
          className="w-full h-full object-cover brightness-[0.3]" 
          alt="Gym Interior" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/60"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl animate-in fade-in slide-in-from-bottom-10 duration-1000">
        <h1 className="font-syncopate text-4xl md:text-7xl font-bold leading-tight mb-6 tracking-tight">
          GOLD LIVE <span className="gold-gradient">FITNESS</span>
        </h1>
        <p className="text-white/60 text-xs md:text-sm font-semibold uppercase tracking-[0.3em] max-w-lg mx-auto leading-loose">
          El club de entrenamiento de referencia en Bueu. 
          Experiencia premium para resultados extraordinarios.
        </p>
        
        <div className="mt-12">
          <a href="#tarifas" className="gold-bg text-black px-10 py-4 font-bold text-xs uppercase tracking-widest rounded shadow-[0_10px_30px_-10px_rgba(212,175,55,0.4)] hover:scale-105 transition-transform duration-300 inline-block">
            Descubre tu potencial
          </a>
        </div>
      </div>

      {/* Decorative arrow */}
      <div className="absolute bottom-10 animate-bounce">
        <svg className="w-6 h-6 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
