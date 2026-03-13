import React from 'react';

const highlights = [
  {
    title: 'Smart Valuation',
    desc: 'Our ML model studies city trends, configuration, and area data to estimate fair property value.',
  },
  {
    title: 'Market Signals',
    desc: 'Real estate metrics are refreshed to reflect changing demand across micro-markets.',
  },
  {
    title: 'Decision Confidence',
    desc: 'Use predictions as a benchmark before negotiation, investment, or listing decisions.',
  },
];

const About = () => {
  return (
    <main className="bg-white py-14">
      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-r from-slate-900 to-slate-700 p-8 text-white md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">About DreamHomes AI</p>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">Built for modern property decisions</h1>
          <p className="mt-4 max-w-3xl text-slate-200">
            DreamHomes combines data science and user-centric design to provide fast and practical property pricing intelligence.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              key={item.title}
            >
              <h2 className="text-xl font-bold text-slate-900">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default About;
