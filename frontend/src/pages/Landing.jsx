import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ParticlesBackground from '../components/ParticlesBackground';
import Navbar from '../components/Navbar';
import { FiCode, FiAward, FiTerminal, FiTrendingUp, FiCheckCircle, FiChevronRight, FiUsers, FiCpu, FiPlay } from 'react-icons/fi';

const phrases = [
  "Master Algorithmic Interviews.",
  "Compete in Global Rating Sprints.",
  "Conquer Dynamic Programming.",
  "Run Code in Real-Time Skeletons."
];

const Landing = () => {
  const [currentPhraseIdx, setCurrentPhraseIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIdx];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentPhrase.substring(0, displayedText.length + 1));
        if (displayedText.length === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayedText(currentPhrase.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setCurrentPhraseIdx((prev) => (prev + 1) % phrases.length);
        }
      }
    }, isDeleting ? 30 : 65);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentPhraseIdx]);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 relative overflow-x-hidden">
      <Navbar />
      <ParticlesBackground />

      {/* Glow Orbs */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-40 right-1/4 w-[450px] h-[450px] bg-purple-600/15 rounded-full blur-[130px] pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-semibold mb-8 animate-glow">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
          <span>Next-Gen Competitive Coding & Technical Interview Arena</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-tight">
          Where Elite Coders <br />
          <span className="text-gradient">Rise to the Podium.</span>
        </h1>

        <div className="h-12 mt-6 flex items-center justify-center font-mono text-lg sm:text-2xl text-cyan-400 font-semibold">
          <span>{displayedText}</span>
          <span className="w-0.5 h-6 bg-pink-500 ml-1 animate-pulse"></span>
        </div>

        <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-slate-400 leading-relaxed font-light">
          AlgoArena combines the algorithmic rigor of LeetCode, competitive sprints of Codeforces, and the modern developer experience of GitHub. Backed by high-speed evaluation engines.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/problems"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-base bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:to-pink-500 text-white shadow-xl shadow-blue-500/25 transition-all transform hover:scale-105 flex items-center justify-center space-x-2 font-mono"
          >
            <FiCode className="text-xl" />
            <span>Explore 1,200+ Problems</span>
          </Link>
          <Link
            to="/contests"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-base bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-white/10 hover:border-blue-500/40 transition-all flex items-center justify-center space-x-2 font-mono"
          >
            <FiAward className="text-xl text-amber-400" />
            <span>Join Live Contests</span>
          </Link>
        </div>

        {/* Live Code Preview Card */}
        <div className="mt-16 max-w-4xl mx-auto glass-panel rounded-3xl p-6 border border-white/15 shadow-2xl text-left font-mono relative overflow-hidden group">
          <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs text-slate-400">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
              <span className="ml-2 font-semibold text-slate-300">Solution.cpp</span>
            </div>
            <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
              O(N log N) Optimal
            </span>
          </div>

          <pre className="mt-4 text-xs sm:text-sm text-slate-300 overflow-x-auto leading-relaxed">
            <code>
              <span className="text-purple-400">class</span> <span className="text-blue-400">AlgoArenaSolution</span> &#123;<br />
              <span className="text-purple-400">public</span>:<br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-400">int</span> <span className="text-amber-300">solveChallenge</span>(<span className="text-cyan-400">vector</span>&lt;<span className="text-pink-400">int</span>&gt;&amp; nums, <span className="text-pink-400">int</span> target) &#123;<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-slate-500">// Instant Spring Boot + MySQL evaluation engine</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-400">unordered_map</span>&lt;<span className="text-pink-400">int</span>, <span className="text-pink-400">int</span>&gt; seen;<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">for</span> (<span className="text-pink-400">int</span> i = <span className="text-orange-400">0</span>; i &lt; nums.size(); ++i) &#123;<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">if</span> (seen.count(target - nums[i])) <span className="text-purple-400">return</span> seen[target - nums[i]];<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;seen[nums[i]] = i;<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#125;<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">return</span> <span className="text-orange-400">-1</span>;<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&#125;<br />
              &#125;;
            </code>
          </pre>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="relative z-10 py-16 border-y border-white/5 bg-slate-900/40 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-5xl font-extrabold font-mono text-gradient">
                1,200+
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 font-mono uppercase tracking-wider">
                Curated Problems
              </p>
            </div>
            <div>
              <div className="text-3xl sm:text-5xl font-extrabold font-mono text-gradient-cyan">
                480K+
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 font-mono uppercase tracking-wider">
                Submissions Evaluated
              </p>
            </div>
            <div>
              <div className="text-3xl sm:text-5xl font-extrabold font-mono text-purple-400">
                15ms
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 font-mono uppercase tracking-wider">
                Avg Execution Speed
              </p>
            </div>
            <div>
              <div className="text-3xl sm:text-5xl font-extrabold font-mono text-pink-400">
                99.9%
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 font-mono uppercase tracking-wider">
                Platform Uptime
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Designed for <span className="text-gradient">Peak Performance.</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            Everything you need to level up your technical interview readiness and competitive rating.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center text-2xl border border-blue-500/30">
              <FiTerminal />
            </div>
            <h3 className="text-xl font-bold text-white">Split-Screen Code Arena</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Experience our LeetCode-inspired IDE with instant run/submit feedback, custom test cases, and memory/speed benchmarking.
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center text-2xl border border-purple-500/30">
              <FiAward />
            </div>
            <h3 className="text-xl font-bold text-white">Live Grand Contests</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Participate in weekly and bi-weekly algorithmic sprints. Watch your global Elo rating soar on the live leaderboard.
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-pink-500/20 text-pink-400 flex items-center justify-center text-2xl border border-pink-500/30">
              <FiTrendingUp />
            </div>
            <h3 className="text-xl font-bold text-white">GitHub Contribution Heatmap</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Track your daily solving streak, difficulty progression breakdown, and historical submission metrics in a unified dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="relative z-10 py-16 border-t border-white/10 bg-[#020617]/90 text-center">
        <h3 className="text-2xl font-bold text-white mb-6">Ready to crack your next coding interview?</h3>
        <Link
          to="/register"
          className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-xl font-mono text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-500/25 transition-transform hover:scale-105"
        >
          <span>Create Free Account</span>
          <FiChevronRight />
        </Link>
      </footer>
    </div>
  );
};

export default Landing;
