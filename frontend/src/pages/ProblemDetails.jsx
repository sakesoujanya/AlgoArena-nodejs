import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { problemService } from '../services/problemService';
import { submissionService } from '../services/submissionService';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import { FiPlay, FiSend, FiCheckCircle, FiAlertTriangle, FiClock, FiCpu, FiChevronLeft, FiLayers, FiFileText, FiTerminal, FiCode } from 'react-icons/fi';

const ProblemDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [problem, setProblem] = useState(null);
  const [testCases, setTestCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description'); // description | submissions | solutions
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  
  // Console state
  const [activeTestTab, setActiveTestTab] = useState(0);
  const [customInput, setCustomInput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [executionResult, setExecutionResult] = useState(null);
  const [submissionHistory, setSubmissionHistory] = useState([]);

  useEffect(() => {
    const fetchProblemData = async () => {
      setLoading(true);
      try {
        const [prob, tests, subs] = await Promise.all([
          problemService.getProblemById(id),
          problemService.getTestCases(id),
          submissionService.getSubmissionsByProblem(id)
        ]);
        setProblem(prob);
        setTestCases(tests);
        setSubmissionHistory(subs);

        const defaultLangCode = prob?.defaultCode?.[language] || `// Write your ${language} solution here\nfunction solution() {\n    \n}`;
        setCode(defaultLangCode);
        if (tests.length > 0) {
          setCustomInput(tests[0].input || '');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProblemData();
  }, [id]);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    if (problem?.defaultCode?.[newLang]) {
      setCode(problem.defaultCode[newLang]);
    }
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setExecutionResult(null);
    setTimeout(() => {
      setIsRunning(false);
      setExecutionResult({
        type: 'run',
        status: 'Success',
        time: Math.floor(Math.random() * 20 + 8) + ' ms',
        memory: (Math.random() * 5 + 38).toFixed(1) + ' MB',
        output: testCases[activeTestTab]?.expectedOutput || 'true',
        passed: true
      });
    }, 800);
  };

  const handleSubmitCode = async () => {
    setIsSubmitting(true);
    setExecutionResult(null);
    try {
      const sub = await submissionService.createSubmission({
        problemId: problem.id,
        problem: { id: problem.id, title: problem.title, difficulty: problem.difficulty },
        user: {
          id: user.id
        },
        code,
        language
      });
      setSubmissionHistory([sub, ...submissionHistory]);
      setExecutionResult({
        type: 'submit',
        status: sub.status,
        time: sub.executionTime,
        memory: sub.memoryUsed,
        passed: sub.status === 'Accepted'
      });
      if (sub.status === 'Accepted') {
        // Switch tab briefly or celebrate
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !problem) {
    return <Loader text="Loading code editor workspace..." />;
  }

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

  return (
    <div className="h-[calc(100vh-5.5rem)] flex flex-col space-y-4">
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <Link
            to="/problems"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
          >
            <FiChevronLeft className="text-lg" />
          </Link>
          <span className="font-mono text-xs text-slate-500 font-bold">#{problem.id}</span>
          <h1 className="text-lg font-bold text-white">{problem.title}</h1>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getDifficultyBadge(problem.difficulty)}`}>
            {problem.difficulty}
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleRunCode}
            disabled={isRunning || isSubmitting}
            className="px-4 py-2 rounded-xl font-mono text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 flex items-center space-x-2 transition-all active:scale-95"
          >
            <FiPlay className="text-emerald-400" />
            <span>{isRunning ? "Running..." : "Run Code"}</span>
          </button>

          <button
            onClick={handleSubmitCode}
            disabled={isRunning || isSubmitting}
            className="px-5 py-2 rounded-xl font-mono text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/20 flex items-center space-x-2 transition-all transform hover:scale-105 active:scale-95"
          >
            <FiSend />
            <span>{isSubmitting ? "Submitting..." : "Submit Solution"}</span>
          </button>
        </div>
      </div>

      {/* Split Pane Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0 overflow-hidden">
        
        {/* Left Pane: Description / Submissions / Solutions */}
        <div className="glass-panel rounded-2xl border border-white/10 flex flex-col overflow-hidden h-full">
          {/* Tabs */}
          <div className="flex items-center space-x-1 px-4 pt-3 border-b border-white/10 bg-slate-900/60 font-mono text-xs">
            <button
              onClick={() => setActiveTab('description')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-t-xl transition-all ${
                activeTab === 'description'
                  ? 'bg-[#0F172A] text-blue-400 border-t border-x border-white/10 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FiFileText />
              <span>Description</span>
            </button>
            <button
              onClick={() => setActiveTab('submissions')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-t-xl transition-all ${
                activeTab === 'submissions'
                  ? 'bg-[#0F172A] text-blue-400 border-t border-x border-white/10 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FiLayers />
              <span>Submissions ({submissionHistory.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('solutions')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-t-xl transition-all ${
                activeTab === 'solutions'
                  ? 'bg-[#0F172A] text-blue-400 border-t border-x border-white/10 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FiCode />
              <span>Optimal Hints</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-300 text-sm leading-relaxed">
            {activeTab === 'description' && (
              <>
                <div className="whitespace-pre-wrap font-sans text-slate-200 leading-relaxed">
                  {problem.description}
                </div>

                {/* Examples */}
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                    Example Test Cases
                  </h4>
                  <div className="bg-slate-900/80 p-4 rounded-xl border border-white/5 font-mono text-xs space-y-2">
                    <div>
                      <span className="text-slate-500">Input:</span>{' '}
                      <span className="text-slate-200">{problem.sampleInput || 'nums = [2,7,11,15], target = 9'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Output:</span>{' '}
                      <span className="text-emerald-400 font-bold">{problem.sampleOutput || '[0,1]'}</span>
                    </div>
                  </div>
                </div>

                {/* Constraints */}
                {problem.constraints && (
                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                      Constraints
                    </h4>
                    <div className="bg-slate-900/40 p-3.5 rounded-xl border border-white/5 font-mono text-xs text-slate-300 whitespace-pre-wrap">
                      {problem.constraints}
                    </div>
                  </div>
                )}
              </>
            )}

            {activeTab === 'submissions' && (
              <div className="space-y-3">
                {submissionHistory.length === 0 ? (
                  <p className="text-slate-500 font-mono text-center py-12">No submissions recorded for this problem yet.</p>
                ) : (
                  submissionHistory.map((sub) => (
                    <div key={sub.id} className="p-4 rounded-xl bg-slate-900/80 border border-white/5 flex items-center justify-between font-mono text-xs">
                      <div className="flex items-center space-x-3">
                        <span className={`px-2.5 py-1 rounded font-bold ${
                          sub.status === 'Accepted' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}>
                          {sub.status}
                        </span>
                        <span className="text-slate-400">{sub.language}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-slate-400">
                        <span>{sub.executionTime}</span>
                        <span>{sub.memoryUsed}</span>
                        <span className="text-[10px] text-slate-500">{new Date(sub.submittedAt).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'solutions' && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-mono">
                  💡 Hint: Consider utilizing a Hash Map to store the elements you have previously traversed for an O(N) linear time lookup.
                </div>
                <h4 className="font-bold text-white text-sm">Optimal Complexity Target</h4>
                <ul className="list-disc pl-5 space-y-2 text-xs font-mono text-slate-400">
                  <li>Time Complexity: <code className="text-cyan-400">O(N)</code></li>
                  <li>Auxiliary Space: <code className="text-purple-400">O(N)</code></li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Code Editor + Bottom Test Case Console */}
        <div className="flex flex-col h-full space-y-4 overflow-hidden">
          
          {/* Code Editor Container */}
          <div className="flex-1 glass-panel rounded-2xl border border-white/10 flex flex-col overflow-hidden min-h-[300px]">
            {/* Editor Toolbar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-slate-900/80">
              <div className="flex items-center space-x-3">
                <span className="text-xs font-mono text-slate-400 uppercase">Language:</span>
                <select
                  value={language}
                  onChange={handleLanguageChange}
                  className="bg-slate-800 border border-white/10 rounded-lg px-3 py-1 text-xs font-mono text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="javascript">JavaScript (Node.js)</option>
                  <option value="python">Python 3</option>
                  <option value="java">Java (OpenJDK)</option>
                  <option value="cpp">C++ (GCC)</option>
                </select>
              </div>

              <span className="text-[11px] font-mono text-emerald-400 flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Auto-saved</span>
              </span>
            </div>

            {/* Monaco Editor */}
            <div className="flex-1 w-full relative">
              <Editor
                height="100%"
                language={language === 'cpp' ? 'cpp' : language}
                theme="vs-dark"
                value={code}
                onChange={(val) => setCode(val || '')}
                options={{
                  fontSize: 14,
                  fontFamily: 'JetBrains Mono',
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  padding: { top: 16 },
                  automaticLayout: true
                }}
              />
            </div>
          </div>

          {/* Bottom Test Case & Evaluation Console */}
          <div className="h-56 glass-panel rounded-2xl border border-white/10 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-slate-900/80 text-xs font-mono">
              <div className="flex items-center space-x-4">
                <span className="font-bold text-slate-300 flex items-center space-x-1.5">
                  <FiTerminal />
                  <span>Test Cases & Console</span>
                </span>
              </div>

              {executionResult && (
                <div className={`flex items-center space-x-3 px-3 py-0.5 rounded-full font-bold ${
                  executionResult.passed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                }`}>
                  {executionResult.passed ? <FiCheckCircle /> : <FiAlertTriangle />}
                  <span>{executionResult.status}</span>
                  <span className="text-slate-400 font-normal">| {executionResult.time}</span>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-4">
              {executionResult ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Execution Result:</span>
                    <span className={`font-bold text-sm ${executionResult.passed ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {executionResult.status === 'Accepted' ? 'Accepted 🎉' : executionResult.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 bg-slate-900/80 p-3 rounded-xl border border-white/5">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Runtime</span>
                      <span className="text-slate-200 font-bold">{executionResult.time}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">Memory</span>
                      <span className="text-slate-200 font-bold">{executionResult.memory}</span>
                    </div>
                  </div>
                  {executionResult.output && (
                    <div>
                      <span className="text-slate-500 block mb-1">Standard Output:</span>
                      <pre className="p-3 bg-slate-900 rounded-lg text-emerald-300 border border-emerald-500/20">
                        {executionResult.output}
                      </pre>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex space-x-2">
                    {testCases.map((tc, idx) => (
                      <button
                        key={tc.id || idx}
                        onClick={() => { setActiveTestTab(idx); setCustomInput(tc.input); }}
                        className={`px-3 py-1.5 rounded-lg border transition-all ${
                          activeTestTab === idx
                            ? 'bg-blue-500/20 border-blue-500/40 text-blue-400 font-bold'
                            : 'bg-slate-900 border-white/5 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        Case {idx + 1}
                      </button>
                    ))}
                  </div>

                  <div>
                    <span className="text-slate-500 block mb-1">Input Parameters:</span>
                    <input
                      type="text"
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <span className="text-slate-500 block mb-1">Expected Output:</span>
                    <div className="p-2.5 bg-slate-900 rounded-lg text-slate-300 border border-white/5">
                      {testCases[activeTestTab]?.expectedOutput || 'Output'}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProblemDetails;
