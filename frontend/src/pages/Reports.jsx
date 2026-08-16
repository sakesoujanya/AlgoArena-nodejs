import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { submissionService } from '../services/submissionService';
import Loader from '../components/Loader';
import StatCard from '../components/StatCard';
import { FiCheckCircle, FiXCircle, FiLayers, FiTrendingUp } from 'react-icons/fi';

const Reports = () => {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await submissionService.getUserSubmissions(user?.id || 1);
        setSubmissions(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  if (loading) {
    return <Loader text="Building your reports..." />;
  }

  const total = submissions.length;
  const accepted = submissions.filter((s) => s.status === 'Accepted').length;
  const failed = total - accepted;
  const acceptanceRate = total > 0 ? ((accepted / total) * 100).toFixed(1) : '0.0';

  const byLanguage = submissions.reduce((acc, s) => {
    const lang = s.language || 'unknown';
    acc[lang] = (acc[lang] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Reports</h1>
        <p className="mt-1 text-sm text-slate-400 font-mono">
          A summary of your submission activity on AlgoArena.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Submissions" value={total} icon={<FiLayers />} color="blue" />
        <StatCard title="Accepted" value={accepted} icon={<FiCheckCircle />} color="emerald" />
        <StatCard title="Not Accepted" value={failed} icon={<FiXCircle />} color="pink" />
        <StatCard title="Acceptance Rate" value={`${acceptanceRate}%`} icon={<FiTrendingUp />} color="amber" />
      </div>

      <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
        <h3 className="font-bold text-white text-base border-b border-white/10 pb-3">
          Submissions by Language
        </h3>
        {Object.keys(byLanguage).length === 0 ? (
          <p className="text-slate-500 text-sm font-mono">No submissions yet.</p>
        ) : (
          <div className="space-y-3">
            {Object.entries(byLanguage).map(([lang, count]) => (
              <div key={lang}>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-slate-300 uppercase font-bold">{lang}</span>
                  <span className="text-slate-400">{count}</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${(count / total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
