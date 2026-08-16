import React from 'react';

const StatCard = ({ title, value, subtitle, icon, color = "blue", trend }) => {
  const colorClasses = {
    blue: "from-blue-500/20 to-blue-600/5 text-blue-400 border-blue-500/30",
    purple: "from-purple-500/20 to-purple-600/5 text-purple-400 border-purple-500/30",
    pink: "from-pink-500/20 to-pink-600/5 text-pink-400 border-pink-500/30",
    cyan: "from-cyan-500/20 to-cyan-600/5 text-cyan-400 border-cyan-500/30",
    emerald: "from-emerald-500/20 to-emerald-600/5 text-emerald-400 border-emerald-500/30",
    amber: "from-amber-500/20 to-amber-600/5 text-amber-400 border-amber-500/30",
  };

  const selectedColor = colorClasses[color] || colorClasses.blue;

  return (
    <div className={`glass-card p-5 rounded-2xl bg-gradient-to-br ${selectedColor} relative overflow-hidden group`}>
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl -mr-6 -mt-6 group-hover:scale-150 transition-transform duration-500"></div>
      
      <div className="flex items-center justify-between mb-3 relative z-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        <div className={`w-10 h-10 rounded-xl bg-slate-900/60 flex items-center justify-center border border-white/10 ${selectedColor.split(' ')[1]}`}>
          {icon}
        </div>
      </div>

      <div className="relative z-10 flex items-baseline justify-between">
        <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-mono">
          {value}
        </div>
        {trend && (
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            {trend}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="mt-2 text-xs text-slate-400 font-medium relative z-10">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default StatCard;
