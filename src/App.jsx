import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import TrustedBy from './components/sections/TrustedBy';
import HowItWorks from './components/sections/HowItWorks';
import Benefits from './components/sections/Benefits';
import Testimonials from './components/sections/Testimonials';
import Footer from './components/layout/Footer';
import Call from './components/sections/Call';

function App() {
  return (
    <div className="font-sans text-slate-800 bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <HowItWorks />
        <Benefits />
        <Testimonials />
        <Call />
        
      </main>
      <Footer />
    </div>
  );
}

export default App;