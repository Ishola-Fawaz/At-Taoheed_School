import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.jpg';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top Bar - Contact Info */}
      <div className="bg-primary-900 text-white py-2 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex space-x-6">
            <span className="flex items-center space-x-2">
                <svg className="h-4 w-4 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@attaoheed.edu.ng</span>
            </span>
            <span className="flex items-center space-x-2">
                <svg className="h-4 w-4 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+234 800 123 4567</span>
            </span>
          </div>
          <div className="flex space-x-4">
             <a href="#" className="hover:text-accent-400 transition-colors">Portal Login</a>
             <span>|</span>
             <Link to="/calendar" className="hover:text-accent-400 transition-colors">Calendar</Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
              <img 
                className="h-14 w-auto object-contain" 
                src={logoImg} 
                alt="At-Taoheed School Logo" 
              />
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-serif font-bold text-primary-900 leading-tight">
                  At-Taoheed
                </span>
                <span className="text-xs md:text-sm text-primary-600 font-medium tracking-wide uppercase">
                  Group of Schools
                </span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-gray-700 hover:text-primary-700 px-1 py-2 text-sm font-semibold uppercase tracking-wider transition-colors border-b-2 border-transparent hover:border-accent-500">
                Home
              </Link>
              <Link to="/admissions" className="text-gray-700 hover:text-primary-700 px-1 py-2 text-sm font-semibold uppercase tracking-wider transition-colors border-b-2 border-transparent hover:border-accent-500">
                Admissions
              </Link>
              <Link to="/academics" className="text-gray-700 hover:text-primary-700 px-1 py-2 text-sm font-semibold uppercase tracking-wider transition-colors border-b-2 border-transparent hover:border-accent-500">
                Academics
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-primary-700 px-1 py-2 text-sm font-semibold uppercase tracking-wider transition-colors border-b-2 border-transparent hover:border-accent-500">
                Contact
              </Link>
              <Link to="/admissions" className="bg-accent-600 text-white px-6 py-2.5 rounded-sm text-sm font-bold uppercase tracking-wide hover:bg-accent-700 transition-all shadow-md">
                Apply Now
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-600 hover:text-primary-600 focus:outline-none p-2"
              >
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
            <div className="px-4 pt-2 pb-6 space-y-2">
               {['Home', 'Admissions', 'Academics', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-gray-700 hover:text-primary-700 hover:bg-primary-50 px-3 py-3 rounded-md text-base font-medium"
                >
                  {item}
                </a>
              ))}
               <button className="w-full mt-4 bg-accent-600 text-white px-4 py-3 rounded-sm text-base font-bold uppercase hover:bg-accent-700 shadow-md">
                Apply Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
