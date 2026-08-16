import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { submissionService } from '../services/submissionService';
import Loader from '../components/Loader';
import StatCard from '../components/StatCard';
import { FiUser, FiMail, FiAward, FiCheckCircle, FiTrendingUp, FiZap, FiCalendar, FiMapPin, FiLink, FiEdit2 } from 'react-icons/fi';

const Profile = () => {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const data = await submissionService.getSubmissionsByUser(user?.id || 1);
        setSubmissions(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfileData();
  }, [user]);

  if (loading) {
    return <Loader text="Building contribution heatmap..." />;
  }

  // Generate GitHub-style 52 weeks contribution grid (364 squares)
  const generateContributionGrid = () => {
    const grid = [];
    const intensities = [
      'bg-slate-800/80',
      'bg-emerald-900/60',
      'bg-emerald-700/80',
      'bg-emerald-500',
      'bg-emerald-400 shadow-sm shadow-emerald-400/50'
    ];

    for (let week = 0; week < 52; week++) {
      const col = [];
      for (let day = 0; day < 7; day++) {
        // Pseudo random intensity or patterned
        const val = (week * 7 + day) % 11 === 0 ? 4 : (week * 7 + day) % 5 === 0 ? 3 : (week * 7 + day) % 3 === 0 ? 2 : (week * 7 + day) % 2 === 0 ? 1 : 0;
        col.push(
          <div
            key={`${week}-${day}`}
            title={`${val * 3} problems solved`}
            className={`w-3 h-3 rounded-[3px] ${intensities[val]} transition-transform hover:scale-150 cursor-pointer`}
          />
        );
      }
      grid.push(
        <div key={week} className="flex flex-col space-y-1">
          {col}
        </div>
      );
    }
    return grid;
  };

  const achievements = [
    { id: 1, title: 'Annual Guardian', desc: 'Solved problems 30 consecutive days', icon: '🛡️', color: 'border-blue-500/30 bg-blue-500/10' },
    { id: 2, title: 'Speed Demon', desc: 'Execution runtime faster than 99%', icon: '⚡', color: 'border-amber-500/30 bg-amber-500/10' },
    { id: 3, title: 'Graph Master', desc: 'Solved 50+ Graph & Tree challenges', icon: '🕸️', color: 'border-purple-500/30 bg-purple-500/10' },
    { id: 4, title: 'Contest Podium', desc: 'Ranked Top 10 in Weekly Grand Sprint', icon: '🏆', color: 'border-emerald-500/30 bg-emerald-500/10' }
  ];

  return (
    <div className="space-y-8">
      {/* Top Profile Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
          {/* Avatar */}
          <div className="relative group">
            <img
              src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
              alt={user?.username}
              className="w-32 h-32 rounded-3xl object-cover ring-4 ring-blue-500/40 shadow-2xl"
            />
            <span className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-emerald-400 border-2 border-slate-900 animate-pulse" title="Online"></span>
          </div>

          {/* User Info */}
          <div className="flex-1 text-center md:text-left space-y-3">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-white">{user?.username || 'alex_coder'}</h1>
                <p className="text-sm text-slate-400 font-mono mt-0.5">{user?.email || 'alex@algoarena.io'}</p>
              </div>

              <div className="flex items-center space-x-3">
                <span className="px-4 py-1.5 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 font-mono text-xs font-bold">
                  Div 1 • Rating 2150
                </span>
                <button className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-white/10">
                  <FiEdit2 />
                </button>
              </div>
            </div>

            <p className="text-sm text-slate-300 max-w-2xl font-light">
              Full-stack software engineer & competitive programmer. Passionate about system design, dynamic programming optimizations, and clean code.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-2 text-xs font-mono text-slate-400">
              <div className="flex items-center space-x-1.5">
                <FiMapPin className="text-pink-400" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <FiLink className="text-cyan-400" />
                <span>github.com/algoarena</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <FiCalendar className="text-amber-400" />
                <span>Joined January 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Solved" value="423" subtitle="Top 8% globally" icon={<FiCheckCircle />} color="blue" />
        <StatCard title="Elo Rating" value="2,150" subtitle="Grandmaster tier" icon={<FiAward />} color="purple" trend="+45 pt" />
        <StatCard title="Current Streak" value="42 Days 🔥" subtitle="Longest 84 days" icon={<FiZap />} color="amber" />
        <StatCard title="Acceptance Rate" value="68.4%" subtitle="High Precision" icon={<FiTrendingUp />} color="emerald" />
      </div>

      {/* GitHub Heatmap Contribution Graph */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h3 className="font-bold text-white text-lg">Submission Activity Heatmap</h3>
            <p className="text-xs text-slate-400 font-mono">Total 1,040 algorithmic submissions in the past year</p>
          </div>
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
            <span>Less</span>
            <span className="w-3 h-3 rounded-[2px] bg-slate-800"></span>
            <span className="w-3 h-3 rounded-[2px] bg-emerald-900"></span>
            <span className="w-3 h-3 rounded-[2px] bg-emerald-700"></span>
            <span className="w-3 h-3 rounded-[2px] bg-emerald-500"></span>
            <span className="w-3 h-3 rounded-[2px] bg-emerald-400"></span>
            <span>More</span>
          </div>
        </div>

        {/* Grid Container */}
        <div className="overflow-x-auto py-4">
          <div className="flex space-x-1 min-w-max">
            {generateContributionGrid()}
          </div>
        </div>
      </div>

      {/* Achievements Showcase */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
        <h3 className="font-bold text-white text-lg border-b border-white/10 pb-4">Unlocked Badges & Medals</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((badge) => (
            <div key={badge.id} className={`p-5 rounded-2xl border flex items-center space-x-4 ${badge.color}`}>
              <div className="text-4xl">{badge.icon}</div>
              <div>
                <h4 className="font-bold text-white text-sm">{badge.title}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
