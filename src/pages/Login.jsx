import React, { useState } from 'react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email || !password) {
      setMessage('Please fill in both email and password.');
      return;
    }

    setMessage('Demo mode: login is currently UI only.');
  };

  return (
    <main className="relative min-h-[78vh] overflow-hidden bg-slate-900">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1800&auto=format&fit=crop')",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-900/85 via-slate-900/75 to-blue-900/80" />

      <section className="relative mx-auto flex min-h-[78vh] max-w-7xl items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-white/30 bg-white/15 p-8 shadow-2xl backdrop-blur-md">
          <h1 className="text-3xl font-black text-white">Welcome Back</h1>
          <p className="mt-2 text-sm text-slate-200">Login to save searches and track predictions.</p>
          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-100">Email</label>
              <input
                className="w-full rounded-lg border border-white/40 bg-white/80 px-3 py-2.5 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                type="email"
                value={email}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-100">Password</label>
              <input
                className="w-full rounded-lg border border-white/40 bg-white/80 px-3 py-2.5 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter password"
                type="password"
                value={password}
              />
            </div>
            <button
              className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700"
              type="submit"
            >
              Login
            </button>
          </form>
          {message && <p className="mt-4 rounded-lg bg-white/20 p-3 text-sm text-white">{message}</p>}
        </div>
      </section>
    </main>
  );
};

export default Login;
