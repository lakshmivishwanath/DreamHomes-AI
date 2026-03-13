import React from 'react';
import { NavLink } from 'react-router-dom';

const navLinkClass = ({ isActive }) =>
  `transition ${isActive ? 'text-blue-700' : 'text-slate-700 hover:text-blue-600'}`;

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <NavLink className="text-2xl font-extrabold tracking-tight text-blue-700" to="/">
          DreamHomes
        </NavLink>

        <ul className="hidden items-center gap-7 text-sm font-semibold text-slate-700 md:flex">
          
          <li>
            <NavLink className={navLinkClass} to="/">
              Buy
            </NavLink>
          </li>

          <li>
            <NavLink className={navLinkClass} to="/prediction">
              Predict
            </NavLink>
          </li>

          <li>
            <NavLink className={navLinkClass} to="/about">
              Agents
            </NavLink>
          </li>

          <li>
            <NavLink
              className="rounded-full bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
              to="/login"
            >
              Login
            </NavLink>
          </li>

        </ul>

        <NavLink
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 md:hidden"
          to="/login"
        >
          Login
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;