import React, { useState, useEffect } from 'react';
import { problemService } from '../../services/problemService';
import Loader from '../../components/Loader';
import { FiPlus, FiTrash2, FiX } from 'react-icons/fi';

const emptyForm = {
  title: '',
  difficulty: 'Medium',
  description: '',
  inputFormat: '',
  outputFormat: '',
  sampleInput: '',
  sampleOutput: '',
};

const ManageProblems = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadProblems = async () => {
    try {
      const data = await problemService.getAllProblems();
      setProblems(data);
    } catch (err) {
      console.error(err);
      setError('Could not load problems.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProblems();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) return;
    setSaving(true);
    try {
      const created = await problemService.createProblem(form);
      setProblems([created, ...problems]);
      setForm(emptyForm);
      setShowForm(false);
    } catch (err) {
      console.error(err);
      setError('Could not create problem.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await problemService.deleteProblem(id);
      setProblems(problems.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      setError('Could not delete problem.');
    }
  };

  if (loading) {
    return <Loader text="Loading problems..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Manage Problems</h1>
          <p className="mt-1 text-sm text-slate-400 font-mono">{problems.length} problems total.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 rounded-xl font-mono text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white flex items-center space-x-2"
        >
          {showForm ? <FiX /> : <FiPlus />}
          <span>{showForm ? 'Cancel' : 'New Problem'}</span>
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
            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white" rows={4} required />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input name="inputFormat" value={form.inputFormat} onChange={handleChange} placeholder="Input Format"
              className="bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white" />
            <input name="outputFormat" value={form.outputFormat} onChange={handleChange} placeholder="Output Format"
              className="bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white" />
            <input name="sampleInput" value={form.sampleInput} onChange={handleChange} placeholder="Sample Input"
              className="bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white" />
            <input name="sampleOutput" value={form.sampleOutput} onChange={handleChange} placeholder="Sample Output"
              className="bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white" />
          </div>
          <button type="submit" disabled={saving}
            className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white">
            {saving ? 'Saving...' : 'Create Problem'}
          </button>
        </form>
      )}

      <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden">
        <table className="w-full text-left text-sm font-mono">
          <thead>
            <tr className="border-b border-white/10 bg-slate-900/80 text-xs uppercase text-slate-400">
              <th className="py-3 px-5">ID</th>
              <th className="py-3 px-5">Title</th>
              <th className="py-3 px-5">Difficulty</th>
              <th className="py-3 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {problems.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-8 text-center text-slate-500">No problems yet.</td>
              </tr>
            ) : (
              problems.map((p) => (
                <tr key={p.id} className="hover:bg-slate-800/50">
                  <td className="py-3 px-5 text-slate-400">#{p.id}</td>
                  <td className="py-3 px-5 text-slate-200 font-sans">{p.title}</td>
                  <td className="py-3 px-5">{p.difficulty}</td>
                  <td className="py-3 px-5 text-right">
                    <button onClick={() => handleDelete(p.id)} className="text-rose-400 hover:text-rose-300">
                      <FiTrash2 />
                    </button>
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

export default ManageProblems;
