// components/sections/Hero.jsx
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="container mx-auto px-6 py-16 md:py-24 flex flex-col-reverse md:flex-row items-center gap-12">
      {/* Text Content */}
      <div className="flex-1 space-y-6 text-center md:text-left">
        <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold mb-2">
          🚀 #1 Finance App in Asia
        </div>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight text-slate-900">
          Master your money <br />
          <span className="text-blue-600">without the stress.</span>
        </h1>
        <p className="text-lg text-slate-500 max-w-lg mx-auto md:mx-0">
          Track expenses, send payments, and manage your savings in one secured platform. simple, fast, and transparent.
        </p>
        <div className="flex items-center justify-center md:justify-start gap-4 pt-4">
          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
            Get Started
          </button>
          <button className="flex items-center gap-2 px-8 py-3 border border-slate-200 rounded-lg hover:border-blue-600 hover:text-blue-600 transition font-medium">
            Watch Demo <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Hero Image / Illustration */}
      <div className="flex-1">
        <div className="relative">
          {/* Abstract blob background */}
          <div className="absolute -z-10 top-0 right-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute -z-10 bottom-0 left-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          
          <img 
            src="https://www.geckoboard.com/uploads/Forecast-dashboard-example.png" 
            alt="App Dashboard" 
            className="rounded-2xl shadow-2xl border border-slate-100 relative z-10"
          />
        </div>
      </div>
    </section>
  );
};
export default Hero;