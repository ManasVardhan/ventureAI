import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return <nav className="bg-white py-4 px-6 md:px-12 shadow-sm fixed w-full z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">VA</span>
          </div>
          <span className="text-navy-900 font-bold text-xl">VentureAI</span>
        </Link>
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-navy-800 hover:text-emerald-600 font-medium">
            Home
          </Link>
          <Link to="/about" className="text-navy-800 hover:text-emerald-600 font-medium">
            Product
          </Link>
          <Link to="/dashboard" className="text-navy-800 hover:text-emerald-600 font-medium">
            Dashboard
          </Link>
          <Link to="/pricing" className="text-navy-800 hover:text-emerald-600 font-medium">
            Pricing
          </Link>
          <Link to="/contact" className="text-navy-800 hover:text-emerald-600 font-medium">
            Contact
          </Link>
          <Link to="/contact" className="bg-gradient-to-r from-emerald-500 to-emerald-700 text-white px-6 py-2 rounded-md font-medium hover:opacity-90 transition-all">
            Request Demo
          </Link>
        </div>
        {/* Mobile menu button */}
        <button className="md:hidden text-navy-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {/* Mobile Navigation */}
      {isMenuOpen && <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-md py-4 px-6">
          <div className="flex flex-col space-y-4">
            <Link to="/" className="text-navy-800 hover:text-emerald-600 font-medium" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link to="/about" className="text-navy-800 hover:text-emerald-600 font-medium" onClick={() => setIsMenuOpen(false)}>
              Product
            </Link>
            <Link to="/dashboard" className="text-navy-800 hover:text-emerald-600 font-medium" onClick={() => setIsMenuOpen(false)}>
              Dashboard
            </Link>
            <Link to="/pricing" className="text-navy-800 hover:text-emerald-600 font-medium" onClick={() => setIsMenuOpen(false)}>
              Pricing
            </Link>
            <Link to="/contact" className="text-navy-800 hover:text-emerald-600 font-medium" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
            <Link to="/contact" className="bg-gradient-to-r from-emerald-500 to-emerald-700 text-white px-6 py-2 rounded-md font-medium hover:opacity-90 transition-all text-center" onClick={() => setIsMenuOpen(false)}>
              Request Demo
            </Link>
          </div>
        </div>}
    </nav>;
};