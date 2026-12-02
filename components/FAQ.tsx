import React from 'react';

const QUESTIONS = [
  ['Can you help if we cannot access a mobile money API?', 'Yes. Limopay is designed to bridge that gap so your app or business system can accept mobile money without managing every provider integration yourself.'],
  ['Do I need a technical team for custom software?', 'No. We explain the process and work with you to understand your requirements, then manage the appropriate technical delivery.'],
  ['Who do you work with?', 'We work with vehicle owners and workshops, businesses and organisations needing software, and individuals or companies seeking financial services.'],
];

const FAQ: React.FC = () => (
  <section className="py-24 bg-slate-50">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
      	<h2 className="text-4xl font-extrabold text-slate-900">FAQ</h2>
      </div>
      <div className="space-y-4">{QUESTIONS.map(([question, answer]) => <details key={question} className="bg-white rounded-2xl border border-slate-100 p-6 group"><summary className="font-bold text-lg text-slate-900 cursor-pointer list-none">{question}</summary><p className="text-slate-600 leading-relaxed mt-4">{answer}</p></details>)}</div>
    </div>
  </section>
);

export default FAQ;
