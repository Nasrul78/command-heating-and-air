'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Phone, CheckCircle2, Star, Clock, ArrowRight, PenTool as Tool, ThermometerSun, Wind, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <Clock className="w-6 h-6" />,
    title: "24/7 Availability",
    desc: "HVAC emergencies don't wait for business hours. Neither do we."
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Licensed & Insured",
    desc: "Complete protection for your property and peace of mind."
  },
  {
    icon: <Star className="w-6 h-6" />,
    title: "Expert Technicians",
    desc: "NATE-certified professionals who get the job done right."
  }
];

const services = [
  {
    title: "Air Conditioning",
    desc: "Full service repair, maintenance and high-efficiency installation for modern cooling systems.",
    icon: <Wind className="w-10 h-10" />,
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecb?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Heating Systems",
    desc: "From furnace repairs to whole-house heating solutions, we keep you warm in the Nebraska winter.",
    icon: <ThermometerSun className="w-10 h-10" />,
    image: "https://images.unsplash.com/photo-1574360523441-6151f884693a?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "System Maintenance",
    desc: "Regular checkups that save you thousands in repairs and extend the life of your HVAC unit.",
    icon: <Tool className="w-10 h-10" />,
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-32">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover filter brightness-[0.2]"
            aria-hidden="true"
            alt="HVAC System"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
              <CheckCircle2 size={16} />
              <span className="text-xs font-bold uppercase tracking-widest">Lincoln's Top-Rated HVAC Team</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-black text-white leading-[1.1] mb-8">
              Take Command of Your <span className="text-blue-500">Home Comfort.</span>
            </h1>
            
            <p className="text-xl text-slate-300 mb-12 leading-relaxed max-w-2xl">
              Professional-grade HVAC repair, installation and maintenance for Lincoln families. 
              Built on trust, speed, and blue-collar excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/contact" 
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-blue-600/30"
              >
                Schedule Service Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a 
                href="tel:4025550123" 
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg backdrop-blur-md transition-all flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                (402) 555-0123
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Bar */}
      <section className="bg-slate-900 border-y border-slate-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-4 p-4"
              >
                <div className="bg-blue-600 text-white p-3 rounded-lg flex-shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">{feature.title}</h3>
                  <p className="text-slate-400 text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.3em] mb-4">Our Services</h2>
            <h3 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-6">Expert HVAC Solutions for Every Season</h3>
            <p className="text-lg text-slate-600">
              We provide comprehensive heating and air conditioning services designed to maximize efficiency and longevity.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-white rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={service.image} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    alt={service.title}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl text-blue-600 shadow-lg">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-2xl font-display font-bold text-slate-900 mb-4">{service.title}</h4>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    {service.desc}
                  </p>
                  <Link 
                    href="/services" 
                    className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all"
                  >
                    Learn More
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-50" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-96 h-96 bg-blue-400 rounded-full blur-[120px] opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-slate-950 rounded-[2.5rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left shadow-2xl">
            <div className="max-w-2xl">
              <h2 className="text-white text-3xl md:text-5xl font-display font-black leading-tight mb-6">
                Ready to get your comfort back under control?
              </h2>
              <p className="text-slate-400 text-lg mb-0">
                Book a consultation or emergency repair today. Lincoln's finest HVAC service is just a call away.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sm:flex-shrink-0">
              <Link 
                href="/contact" 
                className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all text-center shadow-lg shadow-blue-600/20"
              >
                Book Appointment
              </Link>
              <a 
                href="tel:4025550123" 
                className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all text-center"
              >
                Call (402) 555-0123
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
