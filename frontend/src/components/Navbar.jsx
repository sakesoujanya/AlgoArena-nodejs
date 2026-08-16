import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiCode, FiTerminal, FiAward, FiUser, FiLogOut, FiMenu, FiX, FiActivity, FiSettings, FiCheck } from 'react-icons/fi';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [apiModalOpen, setApiModalOpen] = useState(false);
  const [apiUrl, setApiUrl] = useState(localStorage.getItem('algoarena_api_url') || 'http://localhost:5000/api');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Problems', path: '/problems' },
    { name: 'Contests', path: '/contests' },
    { name: 'Leaderboard', path: '/leaderboard' },
    { name: 'Submissions', path: '/submissions' },
    { name: 'Reports', path: '/reports' },
    ...(user?.role === 'ADMIN' ? [{ name: 'Admin', path: '/admin/dashboard' }] : []),
  ];

  const handleSaveApiUrl = (e) => {
    e.preventDefault();
    localStorage.setItem('algoarena_api_url', apiUrl);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      setApiModalOpen(false);
      window.location.reload();
    }, 1000);
  };

  return (
    <>
      <nav className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 bg-[#020617]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Brand Logo */}
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2.5 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-pink-500 p-[2px] shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                  <div className="w-full h-full bg-[#020617] rounded-[10px] flex items-center justify-center">
                    <FiTerminal className="text-blue-400 text-xl group-hover:text-pink-400 transition-colors" />
                  </div>
                </div>
                <div>
                  <span className="text-xl font-extrabold tracking-tight text-white font-mono">
                    Algo<span className="text-gradient">Arena</span>
                  </span>
                  <span className="block text-[9px] font-mono uppercase tracking-widest text-slate-400">
                    Pro Coding Arena
                  </span>
                </div>
              </Link>

              {/* Desktop Nav Links */}
              <div className="hidden md:flex items-center space-x-1">
                {navLinks.map((link) => {
                  const isActive = location.pathname.startsWith(link.path);
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right Side Controls */}
            <div className="hidden md:flex items-center space-x-4">
              {/* API Connection Indicator */}
              <button
                onClick={() => setApiModalOpen(true)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-xs font-mono text-slate-300 transition-all"
                title="Configure Node.js/Express Backend URL"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Backend API</span>
                <FiSettings className="text-slate-400" />
              </button>

              {isAuthenticated && user ? (
                <div className="flex items-center space-x-4">
                  {/* Streak & Points */}
                  <div className="flex items-center space-x-3 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 text-xs font-mono">
                    <span className="text-amber-400 font-bold flex items-center space-x-1">
                      <span>🔥</span>
                      <span>42d Streak</span>
                    </span>
                    <span className="text-slate-600">|</span>
                    <span className="text-blue-400 font-bold">
                      ⭐ {user.points || 12450} pts
                    </span>
                  </div>

                  {/* Profile & Logout */}
                  <div className="flex items-center space-x-2">
                    <Link
                      to="/profile"
                      className="flex items-center space-x-2 pl-2 pr-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
                    >
                      <img
                        src={user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                        alt={user.username}
                        className="w-7 h-7 rounded-lg object-cover ring-2 ring-blue-500/30 group-hover:ring-blue-400"
                      />
                      <span className="text-sm font-semibold text-slate-200 group-hover:text-white font-mono">
                        {user.username || 'User'}
                      </span>
                    </Link>

                    <button
                      onClick={logout}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                      title="Logout"
                    >
                      <FiLogOut className="text-lg" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link
                    to="/login"
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-200 hover:text-white transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="px-5 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-500/25 transition-all transform hover:scale-105"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <button
                onClick={() => setApiModalOpen(true)}
                className="p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-300"
              >
                <FiSettings />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5"
              >
                {mobileMenuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-panel border-t border-white/10 px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium ${
                  location.pathname.startsWith(link.path)
                    ? 'bg-blue-500/20 text-blue-400'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
            {isAuthenticated && user ? (
              <div className="pt-4 border-t border-white/10 space-y-2">
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-4 py-2 rounded-xl bg-white/5"
                >
                  <FiUser className="text-blue-400" />
                  <span className="font-semibold text-white">{user.username}</span>
                </Link>
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-rose-400 hover:bg-rose-500/10"
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="pt-4 grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 rounded-xl text-sm font-semibold bg-slate-800 text-white"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 rounded-xl text-sm font-semibold bg-blue-600 text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Backend API Configuration Modal */}
      {apiModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#020617]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel max-w-md w-full rounded-2xl p-6 border border-white/15 shadow-2xl relative">
            <button
              onClick={() => setApiModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <FiX className="text-xl" />
            </button>

            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
                <FiTerminal className="text-xl" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Backend Connection</h3>
                <p className="text-xs text-slate-400 font-mono">Connect to Node.js/Express + MySQL</p>
              </div>
            </div>

            <form onSubmit={handleSaveApiUrl} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  Backend API Endpoint
                </label>
                <input
                  type="text"
                  value={apiUrl}
                  onChange={(e) => setApiUrl(e.target.value)}
                  placeholder="http://localhost:5000/api"
                  className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                />
                <p className="mt-1.5 text-[11px] text-slate-400">
                  Default is <code className="text-blue-400">http://localhost:5000/api</code>, matching the Express server's default port.
                </p>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setApiModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white flex items-center space-x-1.5 font-mono shadow-lg shadow-blue-500/25"
                >
                  {savedSuccess ? <FiCheck /> : null}
                  <span>{savedSuccess ? "Saved!" : "Save Configuration"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
