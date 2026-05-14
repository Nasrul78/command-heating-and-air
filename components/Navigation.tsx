'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Mail, MapPin, Menu, X, Hammer, Shield, Zap, Thermometer } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-slate-900 text-slate-100 py-2 border-b border-slate-800">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center text-sm gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-blue-400">
              <Phone size={14} />
              <a href="tel:4025550123" className="hover:underline">(402) 555-0123</a>
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <MapPin size={14} />
              Lincoln, NE
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-amber-500 text-amber-950 px-2 py-0.5 rounded font-bold text-[10px] uppercase tracking-wider">
              Emergency Service Available 24/7
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100">
        <nav className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-slate-900 text-white p-2 rounded-lg group-hover:bg-blue-600 transition-colors">
              <Thermometer size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-black leading-none tracking-tighter text-slate-900">COMMAND</span>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] leading-none">Heating & Air</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  href={link.path}
                  className={cn(
                    "text-sm font-semibold transition-colors hover:text-blue-600",
                    pathname === link.path ? "text-blue-600" : "text-slate-600"
                  )}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <Link
              href="/contact"
              className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-blue-600 transition-all hover:scale-105 active:scale-95 shadow-md"
            >
              Get a Free Quote
            </Link>
          </ul>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <ul className="py-4 px-4 space-y-4">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className="block text-lg font-bold text-slate-900 py-2 border-b border-slate-50"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full text-center bg-slate-900 text-white py-3 rounded-lg font-bold"
                  >
                    Get a Free Quote
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
