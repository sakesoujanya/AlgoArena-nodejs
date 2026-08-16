import React, { useState, useEffect } from 'react';
import { dashboardService } from '../../services/dashboardService';
import Loader from '../../components/Loader';
import { FiUsers, FiAlertTriangle } from 'react-icons/fi';

const ManageUsers = () => {
  const [totalUsers, setTotalUsers] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await dashboardService.getAdminDashboard();
        setTotalUsers(data.totalUsers);
      } catch (err) {
        console.error(err);
        setError('Could not load user statistics.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return <Loader text="Loading user statistics..." />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Manage Users</h1>
        <p className="mt-1 text-sm text-slate-400 font-mono">Registered account overview.</p>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-mono">
          {error}
        </div>
      )}

      <div className="glass-panel p-6 rounded-2xl border border-white/10 flex items-center space-x-4 w-fit">
        <div className="w-12 h-12 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center text-xl border border-blue-500/30">
          <FiUsers />
        </div>
        <div>
          <div className="text-2xl font-extrabold text-white font-mono">{totalUsers ?? '—'}</div>
          <div className="text-xs text-slate-400 font-mono uppercase tracking-wider">Total Registered Users</div>
        </div>
      </div>

      <div className="glass-panel p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 flex items-start space-x-3">
        <FiAlertTriangle className="text-amber-400 text-lg flex-shrink-0 mt-0.5" />
        <p className="text-xs text-slate-300 leading-relaxed font-mono">
          The original backend never exposed an endpoint to list, search, or edit
          individual user accounts — only aggregate counts. To keep this migration
          API-compatible with the original project, this page shows what's actually
          available. Listing/editing individual users would require adding a new
          "GET /api/admin/users" endpoint, which is outside the scope of a 1:1 migration.
        </p>
      </div>
    </div>
  );
};

export default ManageUsers;
