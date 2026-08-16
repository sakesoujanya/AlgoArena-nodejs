import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';
import ProblemCard from '../components/ProblemCard';
import Loader from '../components/Loader';
import { problemService } from '../services/problemService';
import { submissionService } from '../services/submissionService';
import { contestService } from '../services/contestService';
import { dashboardService } from '../services/dashboardService';
import { FiCheckCircle, FiTrendingUp, FiZap, FiAward, FiCode, FiLayers, FiCalendar, FiArrowUpRight, FiActivity } from 'react-icons/fi';

const Dashboard = () => {
  const { user } = useAuth();

  const [problems, setProblems] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [contests, setContests] = useState([]);

  const [dashboard, setDashboard] = useState({
    problemsSolved: 0,
    totalSubmissions: 0,
    acceptanceRate: 0,
    contestsJoined: 0,
    totalPoints: 0,
    globalRank: 0,
    codingStreak: 0,
    longestStreak: 0,
    easySolved: 0,
    mediumSolved: 0,
    hardSolved: 0,
    solvedThisWeek: 0,
    weeklyActivity: [0,0,0,0,0,0,0]
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    const fetchData = async () => {
      try {
        const [probs, subs, conts, dash] = await Promise.all([
          problemService.getAllProblems(),
          submissionService.getUserSubmissions(user.id),
          contestService.getContests(),
          dashboardService.getDashboard(user.id),
        ]);

        setProblems(probs);
        setSubmissions(subs);
        setContests(conts);
        setDashboard(dash);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  if (loading) {
    return <Loader text="Loading your dashboard analytics..." />;
  }

  const solvedEasy = dashboard.easySolved;
  const solvedMedium = dashboard.mediumSolved;
  const solvedHard = dashboard.hardSolved;
  const totalSolved = dashboard.problemsSolved;
  const totalProblems = problems.length;
  const weekDays = [
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Sun'
  ];
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-blue-900/40 via-purple-900/30 to-[#0F172A] border border-blue-500/20 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="absolute right-0 top-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div>
          <div className="flex items-center space-x-2.5 mb-2">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-mono font-bold">
              AlgoArena Div 1 Competitive Workspace
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Welcome back, <span className="text-gradient">{user?.username || 'Challenger'}</span> 👋
          </h1>
          <p className="mt-2 text-sm text-slate-400 font-mono">
            Your algorithm streak is active. You are 75 rating points away from Global Grandmaster rank.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 z-10">
          <Link
            to="/problems"
            className="px-5 py-3 rounded-xl font-mono text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 transition-all"
          >
            Solve Random Problem
          </Link>
          <Link
            to="/contests"
            className="px-5 py-3 rounded-xl font-mono text-xs font-bold bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-white/10 transition-all"
          >
            Arena Contests
          </Link>
        </div>
      </div>

      {/* 7 Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Problems Solved"
          value={`${dashboard.problemsSolved} / ${totalProblems}`}
          subtitle="Top 8% globally"
          icon={<FiCheckCircle className="text-lg" />}
          color="blue"
          trend="+12 this week"
        />
        <StatCard
          title="Total Submissions"
          value={dashboard.totalSubmissions}
          subtitle="All languages"
          icon={<FiLayers className="text-lg" />}
          color="purple"
        />
        <StatCard
          title="Acceptance Rate"
          value={`${dashboard.acceptanceRate.toFixed(1)}%`}
          subtitle="Up 2.1% this month"
          icon={<FiTrendingUp className="text-lg" />}
          color="emerald"
          trend="High Accuracy"
        />
        <StatCard
          title="Coding Streak"
          value={`${dashboard.codingStreak} Days 🔥`}
          subtitle={`Longest: ${dashboard.longestStreak} days`}
          icon={<FiZap className="text-lg" />}
          color="amber"
          trend="Active"
        />
        <StatCard
          title="Global Rank"
          value={`#${dashboard.globalRank}`}
          subtitle="Out of 104,000 coders"
          icon={<FiAward className="text-lg" />}
          color="pink"
          trend="Top Tier"
        />
        <StatCard
          title="Contests Joined"
          value={dashboard.contestsJoined}
          subtitle="Best finish: #4"
          icon={<FiCalendar className="text-lg" />}
          color="cyan"
        />
        <StatCard
          title="Total Points"
          value={dashboard.totalPoints}
          subtitle="Level 48 Algorithmic"
          icon={<FiCode className="text-lg" />}
          color="blue"
        />
        <StatCard
          title="Avg Execution Speed"
          value="24 ms"
          subtitle="Faster than 94% coders"
          icon={<FiActivity className="text-lg" />}
          color="purple"
          trend="Optimized"
        />
      </div>

      {/* Main Grid: Difficulty Progress + Performance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Difficulty Progress Card */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="font-bold text-white text-base">Difficulty Breakdown</h3>
            <span className="font-mono text-xs text-slate-400">{totalSolved} Solved</span>
          </div>

          <div className="space-y-5">
            {/* Easy */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-emerald-400 font-bold">Easy</span>
                <span className="text-slate-400">{solvedEasy} / 450</span>
              </div>
              <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full transition-all duration-1000" style={{ width: `${(solvedEasy / 450) * 100}%` }}></div>
              </div>
            </div>

            {/* Medium */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-amber-400 font-bold">Medium</span>
                <span className="text-slate-400">{solvedMedium} / 550</span>
              </div>
              <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full transition-all duration-1000" style={{ width: `${(solvedMedium / 550) * 100}%` }}></div>
              </div>
            </div>

            {/* Hard */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-rose-400 font-bold">Hard</span>
                <span className="text-slate-400">{solvedHard} / 200</span>
              </div>
              <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full transition-all duration-1000" style={{ width: `${(solvedHard / 200) * 100}%` }}></div>
              </div>
            </div>
          </div>

          {/* Tag Cloud */}
          <div className="pt-4 border-t border-white/10">
            <h4 className="text-xs font-mono uppercase text-slate-500 mb-2">Top Proficiencies</h4>
            <div className="flex flex-wrap gap-1.5">
              {['Dynamic Programming', 'Graphs', 'Two Pointers', 'Binary Search', 'Sliding Window', 'Hash Table'].map(tag => (
                <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Chart / Weekly Activity */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div>
                <h3 className="font-bold text-white text-base">Weekly Activity & Rating Gain</h3>
                <p className="text-xs text-slate-400 font-mono">Performance over the past 7 days</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono text-xs font-bold">
                +45 Elo Rating
              </span>
            </div>
            </div>
          {/* Simulated Interactive Bar Graph */}
          <div className="h-48 flex items-end justify-between gap-2 sm:gap-6 pt-4 px-2">
            {weekDays.map((day, i) => (
                <div
                    key={i}
                    className="flex-1 flex flex-col items-center group relative"
                >
                  <div className="w-full bg-slate-800/80 rounded-t-lg overflow-hidden h-36 flex items-end justify-center">
                    <div
                        className="w-full bg-gradient-to-t from-blue-600 via-purple-600 to-pink-500 rounded-t-lg transition-all duration-700"
                        style={{
                          height: `${dashboard.weeklyActivity[i]}%`
                        }}
                    ></div>
                  </div>

                  <span className="mt-2 text-xs font-mono text-slate-400">
        {day}
      </span>
                </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Total Solved This Week: <strong className="text-white">{dashboard.solvedThisWeek} Problems</strong></span>
            <Link to="/profile" className="text-blue-400 hover:underline flex items-center space-x-1">
              <span>View Contribution Grid</span>
              <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Submissions & Recommended Problems */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Activity */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="font-bold text-white text-base">Recent Submissions</h3>
            <Link to="/submissions" className="text-xs font-mono text-blue-400 hover:underline">View All</Link>
          </div>
          <div className="space-y-3">
            {submissions.length === 0 ? (
                <p className="text-slate-500 text-sm">
                  No submissions yet.
                </p>
            ) : (
                submissions.slice(0, 4).map((sub) => (
              <div key={sub.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-white/5 hover:border-white/15 transition-colors">
                <div>
                  <h5 className="text-sm font-semibold text-slate-200">{sub.problem?.title}</h5>
                  <span className="text-[11px] font-mono text-slate-500">
  Recent Submission • {sub.language}
</span>
                </div>
                <span className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold ${
                  sub.status === 'Accepted' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
                }`}>
                  {sub.status}
                </span>
              </div>
                ))
                )}
          </div>
        </div>

        {/* Recommended Next Problems */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="font-bold text-white text-base">Recommended For You</h3>
            <Link to="/problems" className="text-xs font-mono text-blue-400 hover:underline">Problem Set</Link>
          </div>
          <div className="space-y-3">
            {problems.slice(0, 4).map((problem) => (
                <ProblemCard
                    key={problem.id}
                    problem={problem}
                    isSolved={
                      submissions.some(
                          s =>
                              s.problem?.id === problem.id &&
                              s.status === "Accepted"
                      )
                    }
                />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
