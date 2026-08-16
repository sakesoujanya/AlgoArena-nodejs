import React, { useState } from 'react';
import { FiClock, FiUsers, FiAward, FiCheck } from 'react-icons/fi';
import { contestService } from '../services/contestService';
import { useAuth } from '../context/AuthContext';

const ContestCard = ({ contest, onRegister }) => {
  const { user } = useAuth();
  const [registered, setRegistered] = useState(contest.isRegistered || false);
  const [loading, setLoading] = useState(false);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Live':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/40 animate-pulse';
      case 'Upcoming':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/40';
      case 'Ended':
        return 'bg-slate-700/50 text-slate-400 border-slate-600';
      default:
        return 'bg-purple-500/20 text-purple-400 border-purple-500/40';
    }
  };

  const handleRegister = async () => {
    if (registered || contest.status === 'Ended' || !user?.id) return;
    setLoading(true);
    try {
      await contestService.registerForContest(user.id, contest.id);
      setRegistered(true);
      if (onRegister) onRegister(contest.id);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 border border-white/10 hover:border-blue-500/40 transition-all relative overflow-hidden flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${getStatusBadge(contest.status)}`}>
            {contest.status}
          </span>
          <div className="flex items-center space-x-1 text-xs text-slate-400 font-mono">
            <FiClock className="text-blue-400" />
            <span>{contest.duration}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-100 hover:text-blue-400 transition-colors">
          {contest.title}
        </h3>
        <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-2">
          {contest.description}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 pt-4 border-t border-white/5 text-xs font-mono">
          <div className="flex items-center space-x-2 text-slate-300">
            <FiUsers className="text-purple-400" />
            <span>{contest.registeredCount?.toLocaleString()} Registered</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-300">
            <FiAward className="text-amber-400" />
            <span>{contest.prizePool}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 flex items-center justify-between">
        <span className="text-xs text-slate-400 font-mono">
          Start: {new Date(contest.startTime).toLocaleDateString()} {new Date(contest.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>

        {contest.status === 'Ended' ? (
          <button disabled className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5 font-mono">
            Past Contest
          </button>
        ) : registered ? (
          <button disabled className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center space-x-1.5 font-mono">
            <FiCheck />
            <span>Registered</span>
          </button>
        ) : (
          <button
            onClick={handleRegister}
            disabled={loading}
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-500/20 transition-all transform hover:scale-105 active:scale-95 font-mono"
          >
            {loading ? "Registering..." : "Register Now"}
          </button>
        )}
      </div>
    </div>
  );
};

export default ContestCard;
