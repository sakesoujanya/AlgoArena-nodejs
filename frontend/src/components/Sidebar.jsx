import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiCode, FiAward, FiBarChart2, FiLayers, FiUser, FiFileText } from 'react-icons/fi';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <FiHome /> },
    { name: 'Problems', path: '/problems', icon: <FiCode /> },
    { name: 'Contests', path: '/contests', icon: <FiAward /> },
    { name: 'Leaderboard', path: '/leaderboard', icon: <FiBarChart2 /> },
    { name: 'Submissions', path: '/submissions', icon: <FiLayers /> },
    { name: 'Reports', path: '/reports', icon: <FiFileText /> },
    { name: 'Profile', path: '/profile', icon: <FiUser /> },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-white/10 p-4 hidden lg:flex flex-col justify-between min-h-[calc(100vh-4rem)]">
      <div className="space-y-1.5">
        <div className="px-3 py-2 mb-2">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
            Arena Menu
          </span>
        </div>
        {menuItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/10 text-blue-400 border border-blue-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <span className={`text-lg ${isActive ? 'text-blue-400' : 'text-slate-500'}`}>
                {item.icon}
              </span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-900/40 via-purple-900/30 to-slate-900 border border-blue-500/20 text-center">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
          Pro Arena
        </span>
        <h5 className="text-sm font-bold text-white mb-1">Spring Boot Ready</h5>
        <p className="text-xs text-slate-400 mb-3">
          High performance algorithmic code evaluation engine.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
