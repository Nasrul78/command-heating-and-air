'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Users, BadgeCheck, History, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative py-24 bg-slate-900 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-20"
            alt="HVAC background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-8xl font-display font-black text-white mb-8 leading-none tracking-tighter">
              BRED FOR <span className="text-blue-500 underline decoration-blue-500/30 underline-offset-8">QUALITY.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 leading-relaxed max-w-2xl">
              Command Heating & Air was built on the simple philosophy that blue-collar work should be high-tech, honest, and impeccable.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl" />
              <img 
                src="https://images.unsplash.com/photo-1590633190408-050414995955?auto=format&fit=crop&q=80&w=1000" 
                className="rounded-[3rem] shadow-2xl relative z-10"
                alt="HVAC technician at work"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hidden md:block z-20">
                <p className="text-4xl font-display font-black text-blue-600 mb-1">15+</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest leading-none">Years Service in NE</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 text-blue-600 font-bold uppercase tracking-[0.3em] text-sm">
                <History size={18} />
                Our Heritage
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 leading-tight">
                Rooted in Lincoln, <br/>Dedicated to its People.
              </h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Founded by a local technician with a single van and a set of master tools, Command has grown into Lincoln's most trusted name in home comfort. We don't believe in corporate speak or sales quotas—just real solutions for real people.
                </p>
                <p>
                  Every technician at Command undergoes rigorous training, not just in the latest HVAC technology, but in the "Command Standards"—a code of ethics that prioritizes tidiness, transparency, and total system efficiency.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-900 text-white p-3 rounded-xl">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Total Integrity</h4>
                    <p className="text-sm text-slate-500">We fix only what's broken.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-slate-900 text-white p-3 rounded-xl">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Community First</h4>
                    <p className="text-sm text-slate-500">Lincoln is our home.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Values Banner */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white shadow-lg rounded-2xl flex items-center justify-center mx-auto text-blue-600 mb-6">
                <BadgeCheck size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900">Certified Excellence</h3>
              <p className="text-slate-600">NATE-certified and factory trained on all major brands like Trane, Carrier, and Lennox.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white shadow-lg rounded-2xl flex items-center justify-center mx-auto text-blue-600 mb-6">
                <Shield size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900">Warranty Backed</h3>
              <p className="text-slate-600">All our repairs and installations come with a multi-year labor and parts warranty.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-white shadow-lg rounded-2xl flex items-center justify-center mx-auto text-blue-600 mb-6">
                <History size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900">Speed to Service</h3>
              <p className="text-slate-600">Most repairs are completed within 24 hours of your first call. We know you're busy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
             <div className="absolute inset-0 bg-blue-600/5 pointer-events-none" />
             <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-8">Ready to join the <span className="text-blue-500">Command</span> family?</h2>
             <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
               Experience the difference of a professional HVAC partner that treats your home like its own.
             </p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <Link href="/contact" className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group">
                 Book Now
                 <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
               </Link>
               <Link href="/services" className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all">
                 Our Services
               </Link>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
