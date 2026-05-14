'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Wind, ThermometerSun, PenTool as Tool, Droplets, Zap, ShieldCheck, ArrowRight, Star, Phone } from 'lucide-react';
import Link from 'next/link';

const serviceList = [
  {
    icon: <Wind size={32} />,
    title: "Air Conditioning",
    description: "From simple recharges to complex central air installations, our cooling specialists keep your home at the perfect temperature.",
    features: ["Emergency AC Repair", "High-Efficiency Updates", "Ductless Mini-Splits", "Thermostat Integration"],
    color: "blue"
  },
  {
    icon: <ThermometerSun size={32} />,
    title: "Heating & Furnaces",
    description: "Cold Nebraska winters demand a reliable heating system. We provide thorough inspections and expert repairs for all makes.",
    features: ["Furnace Diagnostics", "Heat Pump Service", "System Replacements", "Safety Inspections"],
    color: "orange"
  },
  {
    icon: <Droplets size={32} />,
    title: "Air Quality Control",
    description: "Breath easier with advanced filtration and humidity control systems designed to remove allergens and pollutants.",
    features: ["HEPA Filtration", "UV Light Purifiers", "Whole-House Humidifiers", "Dehumidification"],
    color: "cyan"
  },
  {
    icon: <Tool size={32} />,
    title: "Preventative Care",
    description: "Join our Command Comfort Club for regular maintenance that prevents breakdowns and lowers your energy bills.",
    features: ["Bi-Annual Tune-ups", "Priority Scheduling", "15% Parts Discount", "Filter Replacements"],
    color: "slate"
  }
];

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-slate-50 py-24 border-b border-slate-200">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-display font-black text-slate-900 mb-6 uppercase tracking-tight">
              Full-Spectrum <span className="text-blue-600">HVAC Solutions.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              We don't just fix units; we engineer indoor environments. 
              From precision repairs to complete system design, our work is built to last.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold text-slate-700">
                <ShieldCheck size={16} className="text-green-500" />
                Licensed in Nebraska
              </span>
              <span className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold text-slate-700">
                <Zap size={16} className="text-amber-500" />
                Energy Star Partner
              </span>
              <span className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold text-slate-700">
                <Star size={16} className="text-blue-500" />
                5-Star Google Rated
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {serviceList.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col md:flex-row gap-8 p-8 rounded-3xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-white shadow-xl shadow-slate-200 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-3xl font-display font-black text-slate-900 mb-3">{service.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{service.description}</p>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center gap-2 text-slate-900 font-bold border-b-2 border-slate-900 pb-1 hover:text-blue-600 hover:border-blue-600 transition-all"
                  >
                    Discuss Your Project
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-black mb-6">Our Success Process</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Transparent, professional, and efficient. We respect your time and your home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Diagnostic", desc: "We pinpoint the exact issue using precision tools." },
              { step: "02", title: "Transparent Quote", desc: "Up-front pricing with zero hidden fees." },
              { step: "03", title: "Expert Execution", desc: "Clean, professional work by NATE-certified techs." },
              { step: "04", title: "Zero-Call-Back", desc: "We test everything twice so it's done right once." }
            ].map((item, idx) => (
              <div key={idx} className="relative p-6 border border-slate-800 rounded-2xl md:text-center">
                <span className="text-4xl font-display font-black text-blue-500/20 absolute top-4 left-4 md:static md:block md:mb-4">{item.step}</span>
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-display font-black text-slate-900 mb-6">Need Immediate Assistance?</h2>
            <p className="text-lg text-slate-600 mb-10">
              Our dispatch team is standing by to help with any heating or cooling crisis.
            </p>
            <a 
              href="tel:4025550123" 
              className="inline-flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-blue-600 transition-all shadow-xl shadow-slate-200"
            >
              < Phone size={24} />
              (402) 555-0123
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
