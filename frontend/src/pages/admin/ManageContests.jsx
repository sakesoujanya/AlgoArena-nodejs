import React, { useState, useEffect } from 'react';
import { contestService } from '../../services/contestService';
import Loader from '../../components/Loader';
import { FiPlus, FiX } from 'react-icons/fi';

const emptyForm = {
  title: '',
  description: '',
  difficulty: 'Medium',
  startTime: '',
  endTime: '',
  duration: '',
  status: 'Upcoming',
};

const ManageContests = () => {
  const [contests, setContests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadContests = async () => {
    try {
      const data = await contestService.getContests();
      setContests(data);
    } catch (err) {
      console.error(err);
      setError('Could not load contests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContests();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title) return;
    setSaving(true);
    try {
      const created = await contestService.createContest({
        ...form,
        duration: form.duration ? Number(form.duration) : null,
      });
      setContests([created, ...contests]);
      setForm(emptyForm);
      setShowForm(false);
    } catch (err) {
      console.error(err);
      setError('Could not create contest.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader text="Loading contests..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Manage Contests</h1>
          <p className="mt-1 text-sm text-slate-400 font-mono">{contests.length} contests total.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 rounded-xl font-mono text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white flex items-center space-x-2"
        >
          {showForm ? <FiX /> : <FiPlus />}
          <span>{showForm ? 'Cancel' : 'New Contest'}</span>
        </button>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-mono">
          {error}
        </div>
      )}

      {showForm && (
        <form onSubmit={handleCreate} className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="title" value={form.title} onChange={handleChange} placeholder="Title"
              className="bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white" required />
            <select name="difficulty" value={form.difficulty} onChange={handleChange}
              className="bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white">
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>
          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description"
            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white" rows={3} />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">Start Time</label>
              <input type="datetime-local" name="startTime" value={form.startTime} onChange={handleChange}
                className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white" />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">End Time</label>
              <input type="datetime-local" name="endTime" value={form.endTime} onChange={handleChange}
                className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white" />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">Duration (min)</label>
              <input type="number" name="duration" value={form.duration} onChange={handleChange}
                className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white" />
            </div>
          </div>
          <select name="status" value={form.status} onChange={handleChange}
            className="bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white">
            <option>Upcoming</option>
            <option>Live</option>
            <option>Ended</option>
          </select>
          <button type="submit" disabled={saving}
            className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white">
            {saving ? 'Saving...' : 'Create Contest'}
          </button>
        </form>
      )}

      <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden">
        <table className="w-full text-left text-sm font-mono">
          <thead>
            <tr className="border-b border-white/10 bg-slate-900/80 text-xs uppercase text-slate-400">
              <th className="py-3 px-5">ID</th>
              <th className="py-3 px-5">Title</th>
              <th className="py-3 px-5">Status</th>
              <th className="py-3 px-5">Start Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {contests.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-8 text-center text-slate-500">No contests yet.</td>
              </tr>
            ) : (
              contests.map((c) => (
                <tr key={c.id} className="hover:bg-slate-800/50">
                  <td className="py-3 px-5 text-slate-400">#{c.id}</td>
                  <td className="py-3 px-5 text-slate-200 font-sans">{c.title}</td>
                  <td className="py-3 px-5">{c.status}</td>
                  <td className="py-3 px-5 text-slate-400">
                    {c.startTime ? new Date(c.startTime).toLocaleString() : '—'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageContests;
