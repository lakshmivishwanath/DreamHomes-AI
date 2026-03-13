import React from 'react';
import PredictionForm from '../components/PredictionForm';

const Prediction = () => {
  return (
    <main className="relative overflow-hidden bg-slate-100 py-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.12),transparent_45%)]" />
      <section className="relative mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">Prediction Engine</p>
          <h1 className="mt-2 text-4xl font-black text-slate-900 md:text-5xl">AI Property Price Prediction</h1>
          <p className="mt-4 text-slate-600">
            Fill in the property details below and get an estimated market value instantly.
          </p>
        </div>
        <div className="mt-8 flex justify-center">
          <PredictionForm />
        </div>
      </section>
    </main>
  );
};

export default Prediction;
