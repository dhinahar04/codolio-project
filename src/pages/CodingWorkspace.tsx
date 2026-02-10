import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Editor from '@monaco-editor/react';
import { useAppStore } from '../store/useAppStore';
import { Play, CheckCircle2, XCircle, Terminal, RotateCcw, ChevronDown, ChevronUp, Laptop, Zap, ArrowLeft, Loader2, Lightbulb, Code2, Clock, History } from 'lucide-react';
import { TestResult } from '../types';
import { executeRemoteCode } from '../services/execution';

export const CodingWorkspace: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { problems, solveProblem, solvedProblemIds, theme, defaultLanguage, setDefaultLanguage, submissions, addSubmission } = useAppStore();

    const problem = useMemo(() => problems.find((p) => p.id === id), [problems, id]);

    const language = defaultLanguage;
    const [code, setCode] = useState('');
    const [results, setResults] = useState<TestResult[]>([]);
    const [isRunning, setIsRunning] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [activeTab, setActiveTab] = useState<'console' | 'testcases' | 'submissions'>('console');
    const [leftTab, setLeftTab] = useState<'description' | 'solution'>('description');
    const [solutionLang, setSolutionLang] = useState<string>(defaultLanguage);
    const [isMounted, setIsMounted] = useState(false);
    const [terminalHeight, setTerminalHeight] = useState(40); // Percentage

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (isMounted && !problem) {
            // Keep the user on the page but show "Not Found" state instead of redirecting immediately
        } else if (problem) {
            setCode(problem.templates[language]);
            setResults([]);
        }
    }, [problem, language, isMounted]);

    if (!isMounted) return (
        <div className="h-[calc(100vh-4rem)] flex items-center justify-center">
            <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
        </div>
    );

    if (!problem) {
        return (
            <div className="h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-10 rounded-[40px] border text-center space-y-6 ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-2xl'}`}
                >
                    <div className="w-20 h-20 bg-rose-500/10 text-rose-500 rounded-3xl flex items-center justify-center mx-auto">
                        <XCircle size={40} />
                    </div>
                    <h2 className="text-3xl font-black tracking-tight">Challenge Not Found</h2>
                    <p className="text-slate-500 font-bold max-w-sm">The coding problem you're looking for might have been moved or deleted.</p>
                    <Link to="/problems">
                        <button className="mt-4 px-8 py-3 bg-blue-600 text-white font-black uppercase tracking-widest text-xs rounded-2xl flex items-center gap-2 mx-auto">
                            <ArrowLeft size={16} />
                            Back to Problems
                        </button>
                    </Link>
                </motion.div>
            </div>
        );
    }

    const runCode = async (isSubmit: boolean = false) => {
        if (!code.trim() || code.trim() === problem.templates[language].trim()) {
            setResults([{
                passed: false,
                actualOutput: !code.trim() ? "Error: No code provided. Please write a solution." : "Error: Template code detected. Please implement your solution.",
                expectedOutput: "N/A",
                input: "N/A",
                status: 'Runtime Error'
            }]);
            setActiveTab('testcases');
            return;
        }

        setIsRunning(true);
        setResults([]);
        setActiveTab('testcases');

        try {
            let testResults: TestResult[] = [];

            // Determine which test cases to run
            const visibleCases = problem.testCases.slice(0, 3);
            const hiddenCases = problem.hiddenTestCases || [];
            const casesToRun = isSubmit ? [...visibleCases, ...hiddenCases] : visibleCases;

            if (language === 'javascript') {
                const executeCode = (code: string, inputArgs: any[]) => {
                    const solution = new Function(`return (${code})`)();
                    return solution(...inputArgs);
                };

                testResults = casesToRun.map((tc) => {
                    let passed = false;
                    let actualOutput = '';
                    let status: TestResult['status'] = 'Accepted';
                    try {
                        let args;
                        try {
                            args = JSON.parse(`[${tc.input}]`);
                        } catch {
                            args = [tc.input];
                        }

                        const result = executeCode(code, args);
                        actualOutput = result === undefined ? "undefined" : JSON.stringify(result);
                        passed = actualOutput.replace(/\s/g, '').toLowerCase() === tc.expectedOutput.replace(/\s/g, '').toLowerCase();
                        status = passed ? 'Accepted' : 'Wrong Answer';
                    } catch (err: any) {
                        actualOutput = `Runtime Error: ${err.message}`;
                        status = 'Runtime Error';
                    }
                    return { passed, actualOutput, expectedOutput: tc.expectedOutput, input: tc.input, status };
                });
            } else {
                // Use Piston API for other languages
                testResults = await executeRemoteCode(language, code, problem, casesToRun);
            }

            setResults(testResults);

            if (isSubmit && testResults.length > 0) {
                const allPassed = testResults.every(r => r.passed);
                if (allPassed) {
                    solveProblem(problem.id);
                    setShowSuccess(true);
                    setTimeout(() => setShowSuccess(false), 5000);
                }

                // Add to submissions history
                addSubmission({
                    problemId: problem.id,
                    code: code,
                    language: language,
                    status: allPassed ? 'Accepted' : (testResults.find(r => !r.passed)?.status || 'Wrong Answer'),
                });
            }
        } catch (err: any) {
            setResults([{
                passed: false,
                actualOutput: `Error: ${err.message}. Ensure your solution is correctly defined.`,
                expectedOutput: 'N/A',
                input: 'N/A',
                status: 'Runtime Error'
            }]);
        } finally {
            setIsRunning(false);
        }
    };

    const isSolved = solvedProblemIds.includes(problem.id);

    return (
        <div className={`h-[calc(100vh-4rem)] flex flex-col md:flex-row overflow-hidden relative ${theme === 'dark' ? 'bg-slate-950 text-slate-50' : 'bg-slate-50 text-slate-900'}`}>
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="absolute inset-x-0 top-10 z-[100] flex items-center justify-center pointer-events-none"
                    >
                        <div className="bg-secondary text-primary px-10 py-5 rounded-[32px] shadow-2xl flex items-center gap-4 border-4 border-accent">
                            <Zap size={32} fill="currentColor" />
                            <div className="text-left">
                                <p className="font-black text-2xl uppercase tracking-tighter">Excellent Work!</p>
                                <p className="text-primary font-bold opacity-80 uppercase text-xs tracking-widest">Problem solved in {language}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Left Panel: Problem Content */}
            <div className={`w-full md:w-2/5 border-r flex flex-col overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className={`px-6 border-b flex items-center justify-between ${theme === 'dark' ? 'border-slate-800' : 'border-slate-100'}`}>
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setLeftTab('description')}
                            className={`py-4 text-[10px] font-black uppercase tracking-widest relative transition-all ${leftTab === 'description' ? 'text-blue-500' : 'text-slate-500 hover:text-slate-400'}`}
                        >
                            Description
                            {leftTab === 'description' && (
                                <motion.div layoutId="leftTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
                            )}
                        </button>
                        <button
                            onClick={() => setLeftTab('solution')}
                            className={`py-4 text-[10px] font-black uppercase tracking-widest relative transition-all ${leftTab === 'solution' ? 'text-blue-500' : 'text-slate-500 hover:text-slate-400'}`}
                        >
                            Solution
                            {leftTab === 'solution' && (
                                <motion.div layoutId="leftTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
                            )}
                        </button>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${problem.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-500' :
                            problem.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-500' : 'bg-rose-500/10 text-rose-500'
                            }`}>
                            {problem.difficulty}
                        </span>
                        {isSolved && <CheckCircle2 size={16} className="text-emerald-500" />}
                    </div>
                </div>

                <div className={`flex items-center gap-2 p-2 border-b ${theme === 'dark' ? 'border-slate-800' : 'border-slate-100'}`}>
                    <button
                        onClick={() => setCode(problem.templates[language])}
                        className={`p-2 rounded-xl transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-tight ${theme === 'dark' ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                            }`}
                    >
                        <RotateCcw size={14} />
                        Reset Code
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {leftTab === 'description' ? (
                        <div className="p-6 space-y-8">
                            <section>
                                <p className={`text-[10px] font-black uppercase tracking-widest mb-2 ${theme === 'dark' ? 'text-blue-500' : 'text-blue-600'}`}>
                                    Problem #{problem.id} • {problem.category}
                                </p>
                                <h1 className="text-3xl font-black mb-4 leading-none tracking-tight">
                                    {problem.title}
                                </h1>
                                <div className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600 font-medium'}`}>
                                    {problem.description}
                                </div>
                            </section>

                            <div className={`grid grid-cols-1 gap-4 p-5 rounded-[24px] border ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200 shadow-sm'}`}>
                                <h3 className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 opacity-60">
                                    <Laptop size={14} /> Specifications
                                </h3>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-[9px] font-black uppercase opacity-40 mb-0.5">Input Format</p>
                                        <p className="text-sm font-bold">{problem.inputFormat}</p>
                                    </div>
                                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                                        <p className="text-[9px] font-black uppercase opacity-40 mb-0.5">Output Format</p>
                                        <p className="text-sm font-bold">{problem.outputFormat}</p>
                                    </div>
                                </div>
                            </div>

                            <section className="space-y-4">
                                <h3 className="text-[10px] font-black uppercase tracking-widest opacity-60">Examples</h3>
                                {problem.examples.map((ex, i) => (
                                    <div key={i} className="space-y-2">
                                        <div className={`rounded-2xl border overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                                            <div className={`px-4 py-1.5 border-b text-[9px] font-black uppercase tracking-widest ${theme === 'dark' ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-100 border-slate-100 text-slate-500'}`}>
                                                Input
                                            </div>
                                            <pre className="p-3 text-xs font-mono font-bold whitespace-pre-wrap">{ex.input}</pre>
                                            <div className={`px-4 py-1.5 border-t border-b text-[9px] font-black uppercase tracking-widest ${theme === 'dark' ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-100 border-slate-100 text-slate-500'}`}>
                                                Output
                                            </div>
                                            <pre className={`p-3 text-xs font-mono font-black ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`}>{ex.output}</pre>
                                        </div>
                                    </div>
                                ))}
                            </section>
                        </div>
                    ) : (
                        <div className="p-6 space-y-8">
                            {problem.solutions ? (
                                problem.solutions.map((sol, i) => (
                                    <div key={i} className="space-y-5">
                                        <div className="flex items-center justify-between">
                                            <h2 className="text-xl font-black">{sol.title}</h2>
                                            <div className="flex gap-2">
                                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${theme === 'dark' ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                                                    Time: {sol.complexity.time}
                                                </span>
                                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${theme === 'dark' ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-50 text-purple-600'}`}>
                                                    Space: {sol.complexity.space}
                                                </span>
                                            </div>
                                        </div>

                                        <div className={`p-5 rounded-[24px] border ${theme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600 font-medium'} text-[11px] leading-relaxed`}>
                                            <p className="text-[9px] font-black uppercase tracking-widest mb-1.5 text-primary opacity-60">Approach</p>
                                            {sol.approach}
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                                                {(['javascript', 'python', 'java', 'cpp'] as const).map((lang) => (
                                                    <button
                                                        key={lang}
                                                        onClick={() => setSolutionLang(lang)}
                                                        className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${solutionLang === lang
                                                            ? 'bg-secondary text-primary shadow-md'
                                                            : theme === 'dark' ? 'bg-slate-900 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-500 hover:text-slate-900'
                                                            }`}
                                                    >
                                                        {lang === 'cpp' ? 'C++' : lang.charAt(0).toUpperCase() + lang.slice(1)}
                                                    </button>
                                                ))}
                                            </div>

                                            <div className={`rounded-2xl border overflow-hidden ${theme === 'dark' ? 'bg-[#020617] border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                                                <div className="p-3 border-b border-inherit bg-inherit flex items-center gap-2">
                                                    <Code2 size={12} className="text-secondary" />
                                                    <span className="text-[9px] font-black uppercase tracking-widest opacity-60">Implementation</span>
                                                </div>
                                                <div className="p-5 overflow-x-auto">
                                                    <pre className="text-xs font-mono font-bold leading-relaxed whitespace-pre">
                                                        {sol.code[solutionLang as keyof typeof sol.code] || 'Solution not available for this language yet.'}
                                                    </pre>
                                                </div>
                                            </div>
                                        </div>
                                        {i < (problem.solutions?.length ?? 0) - 1 && <div className="h-px bg-slate-200 dark:bg-slate-800" />}
                                    </div>
                                ))
                            ) : (
                                <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
                                    <div className="w-14 h-14 bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center">
                                        <Lightbulb size={28} />
                                    </div>
                                    <h3 className="text-lg font-black">No Official Solution Yet</h3>
                                    <p className="text-slate-500 text-[10px] font-bold max-w-[200px]">We're working on providing high-quality solutions for this problem. Stay tuned!</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Right Panel: Editor & Execution */}
            <div className={`flex-1 flex flex-col h-full ${theme === 'dark' ? 'bg-[#020617]' : 'bg-white'}`}>
                <div className={`flex items-center justify-between px-6 py-3 border-b ${theme === 'dark' ? 'border-slate-800' : 'border-slate-100'}`}>
                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <select
                                value={language}
                                onChange={(e) => setDefaultLanguage(e.target.value as any)}
                                className={`appearance-none pl-4 pr-10 py-2 rounded-xl text-xs font-black uppercase tracking-widest border transition-all cursor-pointer outline-none ${theme === 'dark' ? 'bg-slate-900 border-slate-800 text-secondary hover:border-secondary' : 'bg-white border-slate-200 text-primary hover:border-secondary shadow-sm'
                                    }`}
                            >
                                <option value="javascript">JavaScript</option>
                                <option value="python">Python 3</option>
                                <option value="java">Java 17</option>
                                <option value="cpp">C++ 20</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50 text-secondary" />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => runCode(false)}
                            disabled={isRunning}
                            className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest border transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2 ${theme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                                }`}
                        >
                            <Play size={14} />
                            Run
                        </button>
                        <button
                            onClick={() => runCode(true)}
                            disabled={isRunning}
                            className={`px-8 py-2.5 bg-secondary hover:bg-accent text-primary font-black uppercase text-xs tracking-widest rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-50 flex items-center gap-3 overflow-hidden group ${isRunning ? '' : 'hover:shadow-secondary/30'
                                }`}
                            title={language !== 'javascript' ? 'Self-verified submission' : ''}
                        >
                            {isRunning ? (
                                <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                            ) : (
                                <CheckCircle2 size={16} fill="currentColor" className="group-hover:translate-x-0.5 transition-transform" />
                            )}
                            {isRunning ? 'Submitting...' : 'Submit'}
                        </button>
                    </div>
                </div>

                <div style={{ height: `${100 - terminalHeight}%` }}>
                    <Editor
                        height="100%"
                        language={language}
                        theme={theme === 'dark' ? 'vs-dark' : 'vs-light'}
                        value={code}
                        onChange={(v) => setCode(v || '')}
                        options={{
                            minimap: { enabled: false },
                            fontSize: 15,
                            fontFamily: "JetBrains Mono, 'Fira Code', Menlo, Monaco, monospace",
                            padding: { top: 24, bottom: 24 },
                            smoothScrolling: true,
                            cursorBlinking: 'smooth',
                            roundedSelection: true,
                            lineNumbersMinChars: 3,
                            scrollBeyondLastLine: false,
                            automaticLayout: true,
                        }}
                    />
                </div>

                {/* Terminal Area */}
                <div
                    style={{ height: `${terminalHeight}%` }}
                    className={`flex flex-col border-t ${theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}
                >
                    <div className={`flex px-6 py-2 items-center justify-between border-b ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'}`}>
                        <div className="flex gap-6">
                            <button
                                onClick={() => setActiveTab('console')}
                                className={`text-[10px] font-black uppercase tracking-[0.2em] py-2 relative transition-all ${activeTab === 'console' ? 'text-blue-500' : 'text-slate-500'
                                    }`}
                            >
                                Console
                                {activeTab === 'console' && <motion.div layoutId="tab-underline" className="absolute bottom-0 inset-x-0 h-0.5 bg-blue-500 rounded-full" />}
                            </button>
                            <button
                                onClick={() => setActiveTab('testcases')}
                                className={`text-[10px] font-black uppercase tracking-[0.2em] py-2 relative transition-all ${activeTab === 'testcases' ? 'text-blue-500' : 'text-slate-500'
                                    }`}
                            >
                                Tests
                                {activeTab === 'testcases' && <motion.div layoutId="tab-underline" className="absolute bottom-0 inset-x-0 h-0.5 bg-blue-500 rounded-full" />}
                            </button>
                            <button
                                onClick={() => setActiveTab('submissions')}
                                className={`text-[10px] font-black uppercase tracking-[0.2em] py-2 relative transition-all ${activeTab === 'submissions' ? 'text-blue-500' : 'text-slate-500'
                                    }`}
                            >
                                Submissions
                                {activeTab === 'submissions' && <motion.div layoutId="tab-underline" className="absolute bottom-0 inset-x-0 h-0.5 bg-blue-500 rounded-full" />}
                            </button>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setTerminalHeight(prev => Math.min(prev + 10, 80))}
                                className={`p-1 rounded-md transition-colors ${theme === 'dark' ? 'hover:bg-slate-800 text-slate-500' : 'hover:bg-slate-200 text-slate-400'}`}
                                title="Increase height"
                            >
                                <ChevronUp size={14} />
                            </button>
                            <button
                                onClick={() => setTerminalHeight(prev => Math.max(prev - 10, 20))}
                                className={`p-1 rounded-md transition-colors ${theme === 'dark' ? 'hover:bg-slate-800 text-slate-500' : 'hover:bg-slate-200 text-slate-400'}`}
                                title="Decrease height"
                            >
                                <ChevronDown size={14} />
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                        {activeTab === 'submissions' ? (
                            <div className="space-y-4">
                                {submissions.filter(s => s.problemId === problem.id).length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center py-10 opacity-30">
                                        <History size={40} className="mb-4" />
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-center">No submissions yet</p>
                                    </div>
                                ) : (
                                    submissions
                                        .filter(s => s.problemId === problem.id)
                                        .map((sub, i) => (
                                            <motion.div
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.05 }}
                                                key={sub.id}
                                                className={`p-6 rounded-[28px] border transition-all ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}
                                            >
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${sub.status === 'Accepted' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                                                            {sub.status}
                                                        </div>
                                                        <div className="flex items-center gap-2 opacity-40">
                                                            <Clock size={12} />
                                                            <span className="text-[10px] font-bold">
                                                                {new Date(sub.timestamp).toLocaleString()}
                                                            </span>
                                                        </div>
                                                        <span className="text-[10px] font-black uppercase tracking-widest opacity-40">
                                                            {sub.language}
                                                        </span>
                                                    </div>
                                                    <button
                                                        onClick={() => {
                                                            setCode(sub.code);
                                                            setActiveTab('console');
                                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                                        }}
                                                        className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${theme === 'dark' ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                                    >
                                                        Restore Code
                                                    </button>
                                                </div>
                                                <div className={`p-4 rounded-2xl font-mono text-xs overflow-x-auto ${theme === 'dark' ? 'bg-slate-950 text-slate-400' : 'bg-slate-50 text-slate-600'}`}>
                                                    <pre className="whitespace-pre">{sub.code.length > 300 ? sub.code.substring(0, 300) + '...' : sub.code}</pre>
                                                </div>
                                            </motion.div>
                                        ))
                                )}
                            </div>
                        ) : results.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center opacity-30">
                                <Terminal size={40} className="mb-4" />
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-center">Awaiting execution</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {results.map((res, i) => {
                                    const isHidden = i >= 3;
                                    return (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            key={i}
                                            className={`p-6 rounded-[28px] border border-l-8 transition-all ${res.passed
                                                ? (theme === 'dark' ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-emerald-50 border-emerald-500/30')
                                                : (theme === 'dark' ? 'bg-rose-500/5 border-rose-500/20' : 'bg-rose-50 border-rose-500/30')
                                                }`}
                                        >
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`p-1.5 rounded-lg ${res.passed ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                                                        {res.passed ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                                                    </div>
                                                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60 italic">
                                                        {isHidden ? 'Hidden Case' : `Case #${i + 1}`}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${res.status === 'Accepted' ? 'bg-emerald-500/20 text-emerald-500' :
                                                        res.status === 'Compilation Error' ? 'bg-amber-500/20 text-amber-500' :
                                                            'bg-rose-500/20 text-rose-500'
                                                        }`}>
                                                        {res.status}
                                                    </span>
                                                </div>
                                            </div>

                                            {(!isHidden || !res.passed) && (
                                                <div className="grid grid-cols-2 gap-8">
                                                    <div className="space-y-1">
                                                        <p className="text-[9px] font-black uppercase opacity-40">Expected Output</p>
                                                        <p className="text-sm font-mono font-bold truncate tracking-tight">
                                                            {isHidden && res.passed ? 'Confidential' : res.expectedOutput}
                                                        </p>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <p className="text-[9px] font-black uppercase opacity-40">Your Output</p>
                                                        <p className={`text-sm font-mono font-black truncate tracking-tight ${res.passed ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                            {(isHidden && res.passed) ? 'Confidential' : res.actualOutput}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            {isHidden && res.passed && (
                                                <p className="text-[10px] font-bold opacity-40 italic mt-2">Passed against a hidden competitive-programming test case.</p>
                                            )}
                                        </motion.div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
