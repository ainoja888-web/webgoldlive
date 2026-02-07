
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="py-12 border-t border-white/5 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="font-syncopate text-lg tracking-[8px] text-[#d4af37] mb-8">
          GOLD LIVE
        </div>
        
        <div className="flex justify-center space-x-6 mb-10">
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white/40 hover:bg-[#d4af37] hover:text-black transition-all duration-300">
             <i className="fa-brands fa-instagram text-xl"></i>
          </a>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white/40 hover:bg-[#d4af37] hover:text-black transition-all duration-300">
             <i className="fa-brands fa-facebook-f"></i>
          </a>
        </div>

        <p className="font-syncopate text-[0.45rem] text-white/20 tracking-[4px] uppercase">
          &copy; {currentYear} GOLD LIVE FITNESS CENTER · BUEU · PREMIUM TRAINING
        </p>
      </div>
    </footer>
  );
};

export default Footer;
