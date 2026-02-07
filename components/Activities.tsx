
import React from 'react';
import { CLASSES } from '../constants';

const Activities: React.FC = () => {
  return (
    <section id="actividades" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-syncopate text-2xl md:text-3xl font-bold mb-4 tracking-wider uppercase">Nuestras Clases</h2>
          <div className="w-20 h-1 gold-bg mx-auto mb-8 opacity-50"></div>
          <p className="text-white/40 text-sm max-w-xl mx-auto leading-relaxed">
            Desde alta intensidad hasta control mental y físico. Encuentra la disciplina que mejor se adapta a tus objetivos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CLASSES.map((item) => (
            <div 
              key={item.id} 
              className="relative h-[350px] rounded-2xl overflow-hidden group cursor-pointer border border-white/5 shadow-2xl"
            >
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 brightness-[0.4] group-hover:brightness-[0.2]"
              />
              <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black via-transparent to-transparent">
                <h3 className="font-syncopate text-lg text-[#d4af37] mb-2 transform transition-transform duration-500 group-hover:-translate-y-2">
                  {item.title}
                </h3>
                
                <div className="flex gap-1.5 mb-4 transform transition-opacity duration-500">
                  {[...Array(5)].map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1 w-6 rounded-full ${i < item.intensity ? 'gold-bg' : 'bg-white/10'}`}
                    ></div>
                  ))}
                </div>

                <p className="text-xs text-white/50 leading-relaxed max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
