
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import Activities from './components/Activities';
import Schedule from './components/Schedule';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ChatAssistant from './components/ChatAssistant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] selection:bg-[#d4af37] selection:text-black">
      <Header />
      <main>
        <Hero />
        <Pricing />
        <Activities />
        <Schedule />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <ChatAssistant />
      
      {/* FontAwesome script for icons */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
    </div>
  );
};

export default App;
