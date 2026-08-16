import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiCircle, FiChevronRight } from 'react-icons/fi';

const ProblemCard = ({ problem, isSolved = false }) => {
  const getDifficultyColor = (diff) => {
    switch (diff) {
      case 'Easy':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Hard':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default:
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    }
  };

  return (
    <Link
      to={`/problems/${problem.id}`}
      className="glass-card flex items-center justify-between p-4 rounded-xl hover:bg-slate-800/60 transition-all group border border-white/5 hover:border-blue-500/30"
    >
      <div className="flex items-center space-x-4">
        <div className="text-lg">
          {isSolved ? (
            <FiCheckCircle className="text-emerald-400" title="Solved" />
          ) : (
            <FiCircle className="text-slate-600 group-hover:text-slate-400 transition-colors" />
          )}
        </div>
        <div>
          <div className="flex items-center space-x-2.5">
            <span className="font-mono text-xs text-slate-500 font-semibold">
              #{problem.id}
            </span>
            <h4 className="font-semibold text-slate-200 group-hover:text-blue-400 transition-colors">
              {problem.title}
            </h4>
          </div>
          {problem.category && (
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-[11px] bg-slate-800/80 text-slate-400 px-2 py-0.5 rounded-md border border-white/5">
                {problem.category}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-4 sm:space-x-6">
        {problem.acceptanceRate && (
          <div className="hidden sm:block text-right font-mono text-xs text-slate-400">
            <span>{problem.acceptanceRate}</span>
            <p className="text-[10px] text-slate-500">Acceptance</p>
          </div>
        )}
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getDifficultyColor(problem.difficulty)}`}>
          {problem.difficulty}
        </span>
        <FiChevronRight className="text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
      </div>
    </Link>
  );
};

export default ProblemCard;
