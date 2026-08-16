import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { submissionService } from '../services/submissionService';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import { FiSearch, FiCheckCircle, FiAlertTriangle, FiClock, FiLayers, FiCode, FiUser } from 'react-icons/fi';

const Submissions = () => {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedLang, setSelectedLang] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const userId = user?.id || 1;
        const data = await submissionService.getSubmissionsByUser(userId);
        setSubmissions(data);
        setFiltered(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubmissions();
  }, [user]);

  useEffect(() => {
    let res = submissions;
    if (searchQuery) {
      res = res.filter(s => s.problem?.title?.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    if (selectedStatus !== 'All') {
      res = res.filter(s => s.status === selectedStatus);
    }
    if (selectedLang !== 'All') {
      res = res.filter(s => s.language === selectedLang);
    }
    setFiltered(res);
  }, [searchQuery, selectedStatus, selectedLang, submissions]);

  if (loading) {
    return <Loader text="Loading execution history..." />;
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Accepted':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'Time Limit Exceeded':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'Runtime Error':
      case 'Wrong Answer':
        return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
      default:
        return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Submission History</h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Review all code evaluations, execution times, and memory benchmarking logs.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10">
          <FiLayers className="text-blue-400" />
          <span>Total Submissions: <strong className="text-white">{submissions.length}</strong></span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-white/10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by problem title..."
            className="w-full bg-slate-900/80 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-3">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="All">All Statuses</option>
            <option value="Accepted">Accepted</option>
            <option value="Time Limit Exceeded">Time Limit Exceeded</option>
            <option value="Runtime Error">Runtime Error</option>
          </select>

          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
            className="bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="All">All Languages</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-slate-900/80 text-xs uppercase tracking-wider text-slate-400 font-semibold">
                <th className="py-4 px-6">Time Submitted</th>
                <th className="py-4 px-6">Problem</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Runtime</th>
                <th className="py-4 px-6">Memory</th>
                <th className="py-4 px-6 text-right">Language</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-500 font-mono">
                    No submissions found matching filters.
                  </td>
                </tr>
              ) : (
                filtered.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-4 px-6 text-xs text-slate-400">
                      {new Date(sub.submittedAt).toLocaleString()}
                    </td>
                    <td className="py-4 px-6 font-sans font-semibold text-slate-200 hover:text-blue-400">
                      <Link to={`/problems/${sub.problem?.id}`}>
                        {sub.problem?.title}
                      </Link>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusStyle(sub.status)}`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-xs text-slate-300">
                      {sub.executionTime || '42ms'}
                    </td>
                    <td className="py-4 px-6 text-xs text-slate-300">
                      {sub.memoryUsed || '43.1 MB'}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-xs uppercase font-bold">
                        {sub.language}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Submissions;
