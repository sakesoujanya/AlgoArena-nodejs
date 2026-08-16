import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { problemService } from '../services/problemService';
import Loader from '../components/Loader';
import { FiSearch, FiFilter, FiPlus, FiCheckCircle, FiCircle, FiChevronLeft, FiChevronRight, FiX, FiCheck } from 'react-icons/fi';

const Problems = () => {
  const [problems, setProblems] = useState([]);
  const [filteredProblems, setFilteredProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newProblem, setNewProblem] = useState({
    title: '',
    difficulty: 'Medium',
    category: 'Arrays & Hashing',
    description: '',
    sampleInput: '',
    sampleOutput: ''
  });

  const problemsPerPage = 6;

  useEffect(() => {
    const fetchProblems = async () => {
      setLoading(true);
      try {
        const data = await problemService.getAllProblems();
        setProblems(data);
        setFilteredProblems(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProblems();
  }, []);

  useEffect(() => {
    let res = problems;
    if (searchQuery) {
      res = res.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category?.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    if (selectedDifficulty !== 'All') {
      res = res.filter(p => p.difficulty === selectedDifficulty);
    }
    if (selectedCategory !== 'All') {
      res = res.filter(p => p.category === selectedCategory);
    }
    setFilteredProblems(res);
    setCurrentPage(1);
  }, [searchQuery, selectedDifficulty, selectedCategory, problems]);

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    if (!newProblem.title || !newProblem.description) return;
    try {
      const created = await problemService.createProblem(newProblem);
      setProblems([created, ...problems]);
      setIsCreateModalOpen(false);
      setNewProblem({ title: '', difficulty: 'Medium', category: 'Arrays & Hashing', description: '', sampleInput: '', sampleOutput: '' });
    } catch (err) {
      console.error(err);
    }
  };

  const categories = ['All', 'Arrays & Hashing', 'Binary Search', 'Dynamic Programming', 'Two Pointers', 'Stack', 'Sorting', 'Graph & BFS'];

  // Pagination
  const indexOfLastProblem = currentPage * problemsPerPage;
  const indexOfFirstProblem = indexOfLastProblem - problemsPerPage;
  const currentProblems = filteredProblems.slice(indexOfFirstProblem, indexOfLastProblem);
  const totalPages = Math.ceil(filteredProblems.length / problemsPerPage) || 1;

  const getDifficultyBadge = (diff) => {
    switch (diff) {
      case 'Easy':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'Medium':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'Hard':
        return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
      default:
        return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
    }
  };

  if (loading) {
    return <Loader text="Loading algorithmic challenges..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Problem Set</h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Browse, search, and master {problems.length} technical coding problems.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-4 py-2.5 rounded-xl font-mono text-xs font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-500/20 flex items-center space-x-2 transition-transform hover:scale-105"
        >
          <FiPlus className="text-base" />
          <span>Contribute Problem</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-white/10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search problems by title, tag or keyword..."
            className="w-full bg-slate-900/80 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-blue-500"
          >
            {categories.map(c => (
              <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Problems Table */}
      <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-slate-900/60 text-xs uppercase tracking-wider text-slate-400 font-semibold">
                <th className="py-4 px-6 w-12 text-center">Status</th>
                <th className="py-4 px-6">Title</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Acceptance</th>
                <th className="py-4 px-6 text-right">Difficulty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {currentProblems.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-slate-500 font-mono">
                    No problems match your current search and filter criteria.
                  </td>
                </tr>
              ) : (
                currentProblems.map((problem, idx) => {
                  const isSolved = idx % 3 === 0;
                  return (
                    <tr
                      key={problem.id}
                      className="hover:bg-slate-800/50 transition-colors group cursor-pointer"
                    >
                      <td className="py-4 px-6 text-center">
                        {isSolved ? (
                          <FiCheckCircle className="text-emerald-400 mx-auto text-base" title="Solved" />
                        ) : (
                          <FiCircle className="text-slate-600 mx-auto text-base group-hover:text-slate-400 transition-colors" />
                        )}
                      </td>
                      <td className="py-4 px-6 font-sans font-semibold text-slate-200 group-hover:text-blue-400 transition-colors">
                        <Link to={`/problems/${problem.id}`} className="block">
                          <span className="text-xs font-mono text-slate-500 mr-2">#{problem.id}</span>
                          {problem.title}
                        </Link>
                      </td>
                      <td className="py-4 px-6 text-xs text-slate-400">
                        <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/5">
                          {problem.category || 'Algorithms'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-xs text-slate-300">
                        {problem.acceptanceRate || '52.4%'}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getDifficultyBadge(problem.difficulty)}`}>
                          {problem.difficulty}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900/60 border-t border-white/10 text-xs font-mono">
          <span className="text-slate-400">
            Showing {filteredProblems.length === 0 ? 0 : indexOfFirstProblem + 1} to {Math.min(indexOfLastProblem, filteredProblems.length)} of {filteredProblems.length} problems
          </span>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-700"
            >
              <FiChevronLeft />
            </button>
            <span className="px-3 py-1 rounded bg-blue-500/20 text-blue-400 font-bold">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-700"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>

      {/* Contribute Problem Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#020617]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel max-w-lg w-full rounded-2xl p-6 border border-white/15 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <FiX className="text-xl" />
            </button>

            <h3 className="text-lg font-bold text-white mb-1">Contribute New Problem</h3>
            <p className="text-xs text-slate-400 font-mono mb-4">Add a new algorithmic challenge to the AlgoArena repository.</p>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={newProblem.title}
                  onChange={(e) => setNewProblem({ ...newProblem, title: e.target.value })}
                  placeholder="e.g. Reverse Linked List II"
                  className="w-full bg-slate-900 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Difficulty</label>
                  <select
                    value={newProblem.difficulty}
                    onChange={(e) => setNewProblem({ ...newProblem, difficulty: e.target.value })}
                    className="w-full bg-slate-900 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Category</label>
                  <input
                    type="text"
                    value={newProblem.category}
                    onChange={(e) => setNewProblem({ ...newProblem, category: e.target.value })}
                    className="w-full bg-slate-900 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Problem Description</label>
                <textarea
                  rows={4}
                  required
                  value={newProblem.description}
                  onChange={(e) => setNewProblem({ ...newProblem, description: e.target.value })}
                  placeholder="Explain the problem statement, parameters, constraints..."
                  className="w-full bg-slate-900 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Sample Input</label>
                  <input
                    type="text"
                    value={newProblem.sampleInput}
                    onChange={(e) => setNewProblem({ ...newProblem, sampleInput: e.target.value })}
                    placeholder="nums = [1,2,3]"
                    className="w-full bg-slate-900 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Sample Output</label>
                  <input
                    type="text"
                    value={newProblem.sampleOutput}
                    onChange={(e) => setNewProblem({ ...newProblem, sampleOutput: e.target.value })}
                    placeholder="[3,2,1]"
                    className="w-full bg-slate-900 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 font-mono"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white font-mono shadow-lg shadow-blue-500/25"
                >
                  Create Problem
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Problems;
