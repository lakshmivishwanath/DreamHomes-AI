import React from 'react';

const Footer = () => (
  <footer className="mt-14 border-t border-slate-200 bg-white py-10 text-slate-600">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-sm md:flex-row">
      <p>&copy; {new Date().getFullYear()} DreamHomes. All rights reserved.</p>
      <p className="text-slate-500">Trusted property insights for buyers, renters, and investors.</p>
    </div>
  </footer>
);

export default Footer;
