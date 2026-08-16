import React from 'react';
import { Link } from 'react-router-dom';
import ParticlesBackground from '../components/ParticlesBackground';
import { FiTerminal } from 'react-icons/fi';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#020617] overflow-hidden">
      <ParticlesBackground />

      <div className="relative z-10 max-w-md w-full space-y-8">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center space-x-2.5 group mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-purple-600 to-pink-500 p-[2px] shadow-xl shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#020617] rounded-[14px] flex items-center justify-center">
                <FiTerminal className="text-blue-400 text-2xl group-hover:text-pink-400 transition-colors" />
              </div>
            </div>
          </Link>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm text-slate-400 font-mono">
              {subtitle}
            </p>
          )}
        </div>

        <div className="glass-panel rounded-3xl p-8 border border-white/10 shadow-2xl relative">
          <div className="absolute -top-12 -left-12 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl pointer-events-none"></div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
