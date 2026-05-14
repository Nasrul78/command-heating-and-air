import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, Shield, Thermometer } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-white text-slate-900 p-2 rounded-lg group-hover:bg-blue-400 transition-colors">
                <Thermometer size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-display font-black leading-none tracking-tighter text-white">COMMAND</span>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] leading-none">Heating & Air</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed">
              Lincoln's trusted choice for professional HVAC solutions. Real work. Real quality. Real people.
            </p>
            <div className="flex items-center gap-4 text-white hover:text-blue-400 transition-colors cursor-pointer">
              <Shield size={20} className="text-blue-400" />
              <span className="text-xs font-bold uppercase tracking-widest">Licensed & Insured</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services" className="hover:text-white transition-colors">AC Repair & Install</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Heating Systems</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Maintenance Plans</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Air Quality Control</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Client Reviews</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Join the Team</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Our Service Area</h4>
            <div className="space-y-4">
              <p className="text-sm">Proudly serving Lincoln, Nebraska and surrounding communities.</p>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-400 flex-shrink-0" />
                <p className="text-xs">Lincoln, NE 68501</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-blue-400 flex-shrink-0" />
                <p className="text-sm text-white font-bold">(402) 555-0123</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Command Heating & Air. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
