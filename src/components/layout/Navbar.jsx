import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <span className="text-xl font-bold text-slate-900">Nova</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-slate-500 hover:text-blue-600 font-medium transition">Features</a>
          <a href="#" className="text-slate-500 hover:text-blue-600 font-medium transition">Pricing</a>
          <a href="#" className="text-slate-500 hover:text-blue-600 font-medium transition">About</a>
          <a href="#" className="text-slate-500 hover:text-blue-600 font-medium transition">Support</a>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-slate-900 font-medium hover:text-blue-600 transition">Log In</button>
          <button className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full left-0 px-6 py-4 flex flex-col gap-4 shadow-lg">
          <a href="#" className="text-slate-600 font-medium py-2">Features</a>
          <a href="#" className="text-slate-600 font-medium py-2">Pricing</a>
          <a href="#" className="text-slate-600 font-medium py-2">About</a>
          <hr className="border-slate-100" />
          <button className="w-full py-3 text-slate-900 font-bold border border-slate-200 rounded-lg">Log In</button>
          <button className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg">Get Started</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;