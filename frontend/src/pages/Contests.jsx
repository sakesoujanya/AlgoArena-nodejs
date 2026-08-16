import React, { useState, useEffect } from 'react';
import { contestService } from '../services/contestService';
import ContestCard from '../components/ContestCard';
import Loader from '../components/Loader';
import { FiAward, FiClock, FiCalendar, FiUsers, FiActivity } from 'react-icons/fi';

const Contests = () => {
  const [contests, setContests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All'); // All | Live | Upcoming | Ended

  useEffect(() => {
    const fetchContests = async () => {
      try {
        const data = await contestService.getContests();
        setContests(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchContests();
  }, []);

  if (loading) {
    return <Loader text="Loading live contest arena..." />;
  }

  const liveContests = contests.filter(c => c.status === 'Live');
  const upcomingContests = contests.filter(c => c.status === 'Upcoming');
  const endedContests = contests.filter(c => c.status === 'Ended');

  const filteredContests =
    activeTab === 'All' ? contests :
    activeTab === 'Live' ? liveContests :
    activeTab === 'Upcoming' ? upcomingContests : endedContests;

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <div className="glass-panel rounded-3xl p-8 bg-gradient-to-r from-purple-900/40 via-blue-900/30 to-[#0F172A] border border-purple-500/20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <span className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 text-xs font-mono font-bold mb-4">
          <FiActivity className="animate-pulse text-rose-400" />
          <span>Competitive Rating Arena</span>
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-2xl mx-auto">
          Compete in Live Algorithmic Sprints
        </h1>
        <p className="mt-3 text-sm text-slate-400 font-mono max-w-xl mx-auto">
          Solve 4 algorithmic problems under timed conditions. Climb divisions and earn cash prizes or exclusive platform badges.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex space-x-2">
          {['All', 'Live', 'Upcoming', 'Ended'].map((tab) => {
            const count =
              tab === 'All' ? contests.length :
              tab === 'Live' ? liveContests.length :
              tab === 'Upcoming' ? upcomingContests.length : endedContests.length;

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center space-x-2 ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>{tab} Contests</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                  activeTab === tab ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Contests */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {filteredContests.length === 0 ? (
          <div className="col-span-full py-16 text-center text-slate-500 font-mono glass-panel rounded-2xl">
            No contests currently listed under this filter tab.
          </div>
        ) : (
          filteredContests.map((contest) => (
            <ContestCard key={contest.id} contest={contest} />
          ))
        )}
      </div>
    </div>
  );
};

export default Contests;
