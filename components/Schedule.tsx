
import React from 'react';
import { SCHEDULE } from '../constants';
import { ClassCategory } from '../types';

const getTagColor = (category: string) => {
  switch (category as ClassCategory) {
    case 'GAP': return 'border-pink-500/40 text-pink-400 bg-pink-500/10';
    case 'PILATES': return 'border-blue-500/40 text-blue-400 bg-blue-500/10';
    case 'HIIT': 
    case 'TOTAL BODY': return 'border-[#d4af37]/40 text-[#d4af37] bg-[#d4af37]/10';
    case 'BODY COMBAT': return 'border-red-500/40 text-red-400 bg-red-500/10';
    case 'BOXEO': return 'border-orange-500/40 text-orange-400 bg-orange-500/10';
    case 'BODY PUMP': return 'border-purple-500/40 text-purple-400 bg-purple-500/10';
    default: return 'border-white/20 text-white/60 bg-white/5';
  }
};

const Schedule: React.FC = () => {
  return (
    <section id="horarios" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-syncopate text-2xl md:text-3xl font-bold mb-4 tracking-wider uppercase">Horario de Actividades</h2>
          <div className="w-20 h-1 gold-bg mx-auto mb-8 opacity-50"></div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/5 bg-[#121212]/50 backdrop-blur-xl">
          <table className="w-full text-center border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-[#1a1a1a]">
                <th className="py-6 px-4 font-syncopate text-[0.65rem] tracking-[3px] text-[#d4af37] uppercase border-b border-white/5">Hora</th>
                <th className="py-6 px-4 font-syncopate text-[0.65rem] tracking-[3px] text-[#d4af37] uppercase border-b border-white/5">Lunes</th>
                <th className="py-6 px-4 font-syncopate text-[0.65rem] tracking-[3px] text-[#d4af37] uppercase border-b border-white/5">Martes</th>
                <th className="py-6 px-4 font-syncopate text-[0.65rem] tracking-[3px] text-[#d4af37] uppercase border-b border-white/5">Miércoles</th>
                <th className="py-6 px-4 font-syncopate text-[0.65rem] tracking-[3px] text-[#d4af37] uppercase border-b border-white/5">Jueves</th>
                <th className="py-6 px-4 font-syncopate text-[0.65rem] tracking-[3px] text-[#d4af37] uppercase border-b border-white/5">Viernes</th>
              </tr>
            </thead>
            <tbody>
              {SCHEDULE.map((row, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors duration-300">
                  <td className="py-8 px-4 font-bold text-[#d4af37] border-b border-white/5">{row.time}</td>
                  <td className="py-8 px-4 border-b border-white/5">
                    {row.monday && <span className={`px-4 py-1.5 rounded-full text-[0.6rem] font-black tracking-widest border ${getTagColor(row.monday)}`}>{row.monday}</span>}
                  </td>
                  <td className="py-8 px-4 border-b border-white/5">
                    {row.tuesday && <span className={`px-4 py-1.5 rounded-full text-[0.6rem] font-black tracking-widest border ${getTagColor(row.tuesday)}`}>{row.tuesday}</span>}
                  </td>
                  <td className="py-8 px-4 border-b border-white/5">
                    {row.wednesday && <span className={`px-4 py-1.5 rounded-full text-[0.6rem] font-black tracking-widest border ${getTagColor(row.wednesday)}`}>{row.wednesday}</span>}
                  </td>
                  <td className="py-8 px-4 border-b border-white/5">
                    {row.thursday && <span className={`px-4 py-1.5 rounded-full text-[0.6rem] font-black tracking-widest border ${getTagColor(row.thursday)}`}>{row.thursday}</span>}
                  </td>
                  <td className="py-8 px-4 border-b border-white/5">
                    {row.friday && <span className={`px-4 py-1.5 rounded-full text-[0.6rem] font-black tracking-widest border ${getTagColor(row.friday)}`}>{row.friday}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
