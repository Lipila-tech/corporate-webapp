import React from 'react';
import { Cloud, ShieldCheck, Users } from 'lucide-react';

const REASONS = [
  { title: 'Practical expertise', text: 'We understand real operational needs across technology, automotive supply, and financial services.', icon: Cloud },
  { title: 'Solutions built around you', text: 'Our services are structured to support customers, businesses, workshops, organisations, and individuals.', icon: ShieldCheck },
  { title: 'Zambian insight, broader reach', text: 'We build and deliver services from Zambia with the flexibility to serve customers across African markets.', icon: Users },
];

const WhyLipila: React.FC = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <p className="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-3">Why Lipila Technologies?</p>
        <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6">Service that meets real needs</h2>
        <p className="text-xl text-slate-600">We combine local understanding with dependable delivery across our three core areas of business.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REASONS.map(({ title, text, icon: Icon }) => (
          <div key={title} className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
            <Icon className="w-8 h-8 text-indigo-600 mb-6" />
            <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
            <p className="text-slate-600 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyLipila;
