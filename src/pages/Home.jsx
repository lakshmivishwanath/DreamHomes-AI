import React from 'react';
import { Link } from 'react-router-dom';

const featuredMarkets = [
  { city: 'Gurgaon', trend: 'Up 8.2% YoY', avg: 'INR 10,400 / sqft' },
  { city: 'Noida', trend: 'Up 6.7% YoY', avg: 'INR 8,950 / sqft' },
  { city: 'Bangalore', trend: 'Up 7.4% YoY', avg: 'INR 9,850 / sqft' },
  { city: 'Pune', trend: 'Up 5.8% YoY', avg: 'INR 7,900 / sqft' },
];

const Home = () => {
  return (
    <main>
      <section
        className="relative overflow-hidden bg-slate-950 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2000&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/80 to-slate-800/70" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl items-center px-4 py-16">
          <div className="max-w-3xl">
            <p className="inline-flex rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-200">
              AI Powered Valuation
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight text-white md:text-6xl">
              Find Your Dream Property Price
            </h1>
            <p className="mt-5 text-lg text-slate-200 md:text-xl">
              Get data-backed price predictions in seconds before you buy, rent, or invest.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-700"
                to="/prediction"
              >
                Try Price Prediction
              </Link>
              <Link
                className="rounded-lg border border-white/35 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
                to="/about"
              >
                Explore Insights
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-extrabold text-slate-900">Top Performing Markets</h2>
          <p className="text-sm text-slate-500">Updated with recent listing and transaction trends</p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featuredMarkets.map((market) => (
            <article
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
              key={market.city}
            >
              <h3 className="text-xl font-bold text-slate-900">{market.city}</h3>
              <p className="mt-2 text-sm font-semibold text-emerald-600">{market.trend}</p>
              <p className="mt-4 text-sm text-slate-600">Average Price</p>
              <p className="text-lg font-bold text-slate-800">{market.avg}</p>
              <div className="mt-5 h-1 w-16 rounded bg-blue-200 transition-all group-hover:w-24 group-hover:bg-blue-500" />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
