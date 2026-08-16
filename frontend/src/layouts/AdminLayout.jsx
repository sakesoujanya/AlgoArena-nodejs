import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { FiGrid, FiCode, FiAward, FiUsers } from 'react-icons/fi';

const AdminLayout = ({ children }) => {
  const location = useLocation();

  const menuItems = [
    { name: 'Overview', path: '/admin/dashboard', icon: <FiGrid /> },
    { name: 'Manage Problems', path: '/admin/problems', icon: <FiCode /> },
    { name: 'Manage Contests', path: '/admin/contests', icon: <FiAward /> },
    { name: 'Manage Users', path: '/admin/users', icon: <FiUsers /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#020617] text-slate-100">
      <Navbar />
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-6">
        <aside className="w-64 glass-panel border border-white/10 rounded-2xl p-4 hidden lg:flex flex-col h-fit sticky top-24">
          <div className="px-3 py-2 mb-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
              Admin Panel
            </span>
          </div>
          <div className="space-y-1.5">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center space-x-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/10 text-blue-400 border border-blue-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  <span className={isActive ? 'text-blue-400' : 'text-slate-500'}>{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </aside>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
