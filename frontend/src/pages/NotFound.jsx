import React from 'react';
import { Link } from 'react-router-dom';
import { FiTerminal, FiHome, FiAlertTriangle } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-20 h-20 rounded-3xl bg-rose-500/15 text-rose-400 flex items-center justify-center text-4xl border border-rose-500/30 mb-6 animate-bounce">
        <FiAlertTriangle />
      </div>

      <h1 className="text-6xl sm:text-8xl font-extrabold font-mono text-gradient">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold text-white">
        Runtime Segmentation Fault (Page Not Found)
      </h2>

      <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto font-mono">
        The route you requested could not be resolved in the AlgoArena execution router.
      </p>

      <div className="mt-8 flex items-center space-x-4">
        <Link
          to="/"
          className="px-6 py-3 rounded-xl font-mono text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white flex items-center space-x-2 shadow-lg shadow-blue-500/20"
        >
          <FiHome />
          <span>Return to Homepage</span>
        </Link>
        <Link
          to="/problems"
          className="px-6 py-3 rounded-xl font-mono text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-white/10"
        >
          Browse Problems
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
