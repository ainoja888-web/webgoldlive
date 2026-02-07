
import React from 'react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-24 px-6 bg-[#050505]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h2 className="font-syncopate text-2xl font-bold mb-8 tracking-wider">DÓNDE ESTAMOS</h2>
          <div className="flex items-start gap-4 mb-10 text-white/70">
            <svg className="w-6 h-6 text-[#d4af37] mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-lg">{CONTACT_INFO.address}</p>
          </div>

          <div className="bg-[#121212]/50 p-8 rounded-2xl border-l-4 border-[#d4af37] mb-10">
            <h4 className="font-syncopate text-[0.6rem] text-[#d4af37] tracking-[3px] uppercase mb-6">Horarios de Apertura</h4>
            {CONTACT_INFO.hours.map((h, idx) => (
              <div key={idx} className="flex justify-between items-center mb-3 text-sm">
                <span className="font-bold text-white/80">{h.label}:</span>
                <span className="text-white/50">{h.value}</span>
              </div>
            ))}
          </div>

          <div className="h-[300px] rounded-2xl overflow-hidden grayscale brightness-[0.7] invert-[0.9] border border-white/5">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2959.0715!2d-8.7844!3d42.3245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd2f738084a59533%3A0x6a0a000000000000!2sR%C3%BAa%20Alfonso%20R.%20Castelao%2C%2015%2C%2036930%20Bueu!5e0!3m2!1ses!2ses!4v1700000000000" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              loading="lazy"
            ></iframe>
          </div>
        </div>

        <div className="bg-[#121212] p-12 rounded-3xl border border-[#d4af37]/10 shadow-2xl">
          <h3 className="font-syncopate text-xl font-bold mb-8 tracking-wider uppercase text-center">SOLICITA TU PASE</h3>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            <div>
              <label className="block text-[0.6rem] font-bold text-white/40 uppercase tracking-[2px] mb-2">Nombre completo</label>
              <input 
                type="text" 
                placeholder="Ej. Juan Pérez" 
                className="w-full bg-black/50 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-[#d4af37] transition-colors"
              />
            </div>
            <div>
              <label className="block text-[0.6rem] font-bold text-white/40 uppercase tracking-[2px] mb-2">Email de contacto</label>
              <input 
                type="email" 
                placeholder="juan@email.com" 
                className="w-full bg-black/50 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-[#d4af37] transition-colors"
              />
            </div>
            <div>
              <label className="block text-[0.6rem] font-bold text-white/40 uppercase tracking-[2px] mb-2">Mensaje</label>
              <textarea 
                rows={4} 
                placeholder="¿En qué podemos ayudarte?" 
                className="w-full bg-black/50 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-[#d4af37] transition-colors"
              ></textarea>
            </div>
            <button className="w-full gold-bg text-black font-black uppercase tracking-[3px] py-5 rounded-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-xl">
              Enviar solicitud
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
