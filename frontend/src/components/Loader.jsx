import React from 'react';

const Loader = ({ fullScreen = false, text = "Loading AlgoArena..." }) => {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-[#020617]/90 backdrop-blur-md z-50 flex flex-col items-center justify-center">
        <div className="relative w-20 h-20 flex items-center justify-center">
          <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-2 border-4 border-purple-500/30 border-b-transparent rounded-full animate-spin [animation-direction:reverse]"></div>
        </div>
        <p className="mt-6 text-sm font-medium tracking-wide text-blue-400 animate-pulse font-mono">
          {text}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-10 h-10 border-3 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
      {text && <p className="mt-3 text-xs text-slate-400 font-mono">{text}</p>}
    </div>
  );
};

export default Loader;
