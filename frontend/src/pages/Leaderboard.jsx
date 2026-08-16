import React, { useState, useEffect } from 'react';
import { leaderboardService } from '../services/leaderboardService';
import Loader from '../components/Loader';
import { FiAward, FiSearch, FiTrendingUp, FiCheckCircle, FiUser } from 'react-icons/fi';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const data = await leaderboardService.getLeaderboard();
        setLeaderboard(data);
        setFiltered(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  useEffect(() => {
    if (!search) {
      setFiltered(leaderboard);
    } else {
      setFiltered(
        leaderboard.filter(item =>
          item.user?.username?.toLowerCase().includes(search.toLowerCase()) ||
          item.country?.includes(search)
        )
      );
    }
  }, [search, leaderboard]);

  if (loading) {
    return <Loader text="Calculating global Elo ratings..." />;
  }

  const topThree = leaderboard.slice(0, 3);
  const rest = filtered;

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-bold">
          <FiAward />
          <span>Global Hall of Fame</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          AlgoArena <span className="text-gradient">Leaderboard</span>
        </h1>
        <p className="text-sm text-slate-400 font-mono">
          Live rankings calculated by contest rating gains and problem solving throughput.
        </p>
      </div>

      {/* Top 3 Podium Section */}
      {!search && topThree.length >= 3 && (
        <div className="pt-8 pb-4 max-w-4xl mx-auto flex flex-col sm:flex-row items-end justify-center gap-4 sm:gap-6 px-4">
          
          {/* 2nd Place Silver */}
          <div className="order-2 sm:order-1 flex-1 w-full glass-card p-6 rounded-3xl border border-slate-400/30 text-center relative flex flex-col items-center justify-between h-72 bg-gradient-to-b from-slate-400/10 to-transparent">
            <div className="absolute -top-6 w-12 h-12 rounded-full bg-slate-300 text-slate-900 font-extrabold text-lg flex items-center justify-center shadow-lg shadow-slate-400/30 border-2 border-white">
              🥈
            </div>
            <div className="mt-4">
              <img
                src={topThree[1].user?.avatar}
                alt={topThree[1].user?.username}
                className="w-20 h-20 rounded-2xl object-cover mx-auto ring-4 ring-slate-400/40 shadow-xl"
              />
              <h3 className="mt-3 font-bold text-white text-lg font-mono">{topThree[1].user?.username} {topThree[1].country}</h3>
              <p className="text-xs text-slate-400 font-mono">Rank #2</p>
            </div>
            <div className="w-full pt-3 border-t border-white/10 font-mono">
              <span className="text-xl font-extrabold text-slate-200">{topThree[1].rating}</span>
              <span className="text-[10px] text-slate-400 block uppercase">Elo Rating</span>
            </div>
          </div>

          {/* 1st Place Gold */}
          <div className="order-1 sm:order-2 flex-1 w-full glass-card p-6 rounded-3xl border border-amber-400/50 text-center relative flex flex-col items-center justify-between h-80 bg-gradient-to-b from-amber-500/20 via-purple-900/20 to-transparent shadow-2xl shadow-amber-500/10 scale-105 z-10">
            <div className="absolute -top-7 w-14 h-14 rounded-full bg-amber-400 text-slate-900 font-extrabold text-2xl flex items-center justify-center shadow-lg shadow-amber-400/40 border-2 border-white animate-bounce">
              👑
            </div>
            <div className="mt-4">
              <img
                src={topThree[0].user?.avatar}
                alt={topThree[0].user?.username}
                className="w-24 h-24 rounded-2xl object-cover mx-auto ring-4 ring-amber-400 shadow-2xl"
              />
              <h3 className="mt-3 font-extrabold text-amber-300 text-xl font-mono">{topThree[0].user?.username} {topThree[0].country}</h3>
              <p className="text-xs text-amber-400/80 font-mono font-bold uppercase tracking-widest">Grandmaster #1</p>
            </div>
            <div className="w-full pt-3 border-t border-amber-500/30 font-mono">
              <span className="text-2xl font-extrabold text-amber-400">{topThree[0].rating}</span>
              <span className="text-[10px] text-slate-400 block uppercase">Elo Rating</span>
            </div>
          </div>

          {/* 3rd Place Bronze */}
          <div className="order-3 sm:order-3 flex-1 w-full glass-card p-6 rounded-3xl border border-orange-500/30 text-center relative flex flex-col items-center justify-between h-64 bg-gradient-to-b from-orange-500/10 to-transparent">
            <div className="absolute -top-6 w-12 h-12 rounded-full bg-orange-400 text-slate-900 font-extrabold text-lg flex items-center justify-center shadow-lg shadow-orange-500/30 border-2 border-white">
              🥉
            </div>
            <div className="mt-4">
              <img
                src={topThree[2].user?.avatar}
                alt={topThree[2].user?.username}
                className="w-18 h-18 rounded-2xl object-cover mx-auto ring-4 ring-orange-500/40 shadow-xl"
              />
              <h3 className="mt-3 font-bold text-white text-base font-mono">{topThree[2].user?.username} {topThree[2].country}</h3>
              <p className="text-xs text-slate-400 font-mono">Rank #3</p>
            </div>
            <div className="w-full pt-3 border-t border-white/10 font-mono">
              <span className="text-lg font-extrabold text-orange-300">{topThree[2].rating}</span>
              <span className="text-[10px] text-slate-400 block uppercase">Elo Rating</span>
            </div>
          </div>

        </div>
      )}

      {/* Search Bar */}
      <div className="max-w-md mx-auto relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search coder by handle..."
          className="w-full bg-slate-900 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
        />
      </div>

      {/* Leaderboard Table */}
      <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-slate-900/80 text-xs uppercase tracking-wider text-slate-400 font-semibold">
                <th className="py-4 px-6 w-20 text-center">Rank</th>
                <th className="py-4 px-6">Challenger</th>
                <th className="py-4 px-6">Solved</th>
                <th className="py-4 px-6">Score</th>
                <th className="py-4 px-6 text-right">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {rest.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-slate-500 font-mono">
                    No coders match your search filter.
                  </td>
                </tr>
              ) : (
                rest.map((entry) => {
                  let rankMedal = `#${entry.rank}`;
                  if (entry.rank === 1) rankMedal = '🥇 1st';
                  if (entry.rank === 2) rankMedal = '🥈 2nd';
                  if (entry.rank === 3) rankMedal = '🥉 3rd';

                  return (
                    <tr
                      key={entry.id}
                      className="hover:bg-slate-800/50 transition-colors group"
                    >
                      <td className="py-4 px-6 text-center font-bold text-slate-300">
                        {rankMedal}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <img
                            src={entry.user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                            alt={entry.user?.username}
                            className="w-9 h-9 rounded-xl object-cover ring-1 ring-white/10"
                          />
                          <div>
                            <span className="font-sans font-bold text-white group-hover:text-blue-400 transition-colors block">
                              {entry.user?.username} {entry.country}
                            </span>
                            <span className="text-[11px] text-slate-500">Div 1 Coder</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-slate-300 font-semibold">
                        {entry.problemsSolved}
                      </td>
                      <td className="py-4 px-6 text-blue-400 font-semibold">
                        {entry.score?.toLocaleString()} pts
                      </td>
                      <td className="py-4 px-6 text-right font-extrabold text-amber-400">
                        {entry.rating}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
