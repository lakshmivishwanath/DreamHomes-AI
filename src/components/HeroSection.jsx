import React from 'react';
import PredictionForm from './PredictionForm';

const HeroSection = () => {
  return (
    <section
      className="relative overflow-hidden bg-slate-950 bg-cover bg-center py-16 md:py-24"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1800&auto=format&fit=crop')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/75 to-slate-900/65" />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 text-center">
        <h1 className="text-4xl font-extrabold text-white md:text-6xl">
          Find Your Dream Property Price
        </h1>
        <p className="mt-4 max-w-3xl text-base text-slate-200 md:text-lg">
          Get an instant home value estimate powered by our machine learning model.
        </p>
        <div className="mt-8 w-full">
          <PredictionForm />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
