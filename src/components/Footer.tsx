import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Twitter, Linkedin, Github } from 'lucide-react';
export const Footer = () => {
  return <footer className="bg-navy-900 text-white pt-16 pb-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">VA</span>
              </div>
              <span className="text-white font-bold text-xl">VentureAI</span>
            </div>
            <p className="text-gray-300 mb-4">
              AI-powered automation solutions for venture capital firms.
              Streamline your workflows and make better investment decisions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-emerald-400">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-emerald-400">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-emerald-400">
                <Github size={20} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-emerald-400">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-300 hover:text-emerald-400">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-300 hover:text-emerald-400">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/" className="text-gray-300 hover:text-emerald-400">
                  Roadmap
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-emerald-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/" className="text-gray-300 hover:text-emerald-400">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/" className="text-gray-300 hover:text-emerald-400">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-emerald-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <MapPin size={16} className="text-emerald-400" />
                <span className="text-gray-300">
                  123 Innovation St, San Francisco, CA
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-emerald-400" />
                <a href="mailto:hello@ventureai.com" className="text-gray-300 hover:text-emerald-400">
                  hello@ventureai.com
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-emerald-400" />
                <a href="tel:+14155550123" className="text-gray-300 hover:text-emerald-400">
                  (415) 555-0123
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2023 VentureAI. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="/" className="text-gray-400 hover:text-emerald-400 text-sm">
                Privacy Policy
              </Link>
              <Link to="/" className="text-gray-400 hover:text-emerald-400 text-sm">
                Terms of Service
              </Link>
              <Link to="/" className="text-gray-400 hover:text-emerald-400 text-sm">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};