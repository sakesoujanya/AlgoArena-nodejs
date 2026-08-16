import React, { useState, useEffect } from 'react';
import { dashboardService } from '../../services/dashboardService';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';
import { FiUsers, FiCode, FiAward, FiLayers } from 'react-icons/fi';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProblems: 0,
    totalContests: 0,
    totalSubmissions: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await dashboardService.getAdminDashboard();
        setStats(data);
      } catch (err) {
        console.error(err);
        setError('Could not load admin statistics.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return <Loader text="Loading admin overview..." />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-slate-400 font-mono">Platform-wide statistics at a glance.</p>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-mono">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Users" value={stats.totalUsers} icon={<FiUsers />} color="blue" />
        <StatCard title="Total Problems" value={stats.totalProblems} icon={<FiCode />} color="purple" />
        <StatCard title="Total Contests" value={stats.totalContests} icon={<FiAward />} color="amber" />
        <StatCard title="Total Submissions" value={stats.totalSubmissions} icon={<FiLayers />} color="emerald" />
      </div>
    </div>
  );
};

export default AdminDashboard;
