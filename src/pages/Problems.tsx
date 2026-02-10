import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Search, CheckCircle2, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Problems: React.FC = () => {
    const { problems, solvedProblemIds, theme } = useAppStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterDifficulty, setFilterDifficulty] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');

    const filteredProblems = problems.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDifficulty = filterDifficulty === 'All' || p.difficulty === filterDifficulty;
        return matchesSearch && matchesDifficulty;
    });

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-4xl font-black mb-2">Problem Set</h1>
                    <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'} font-medium`}>
                        Choose from a wide variety of challenges and sharpen your skills.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-secondary transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Search problems or categories..."
                            className={`pl-10 pr-4 py-2.5 rounded-2xl border outline-none transition-all w-full sm:w-64 font-medium ${theme === 'dark' ? 'bg-slate-900 border-slate-800 focus:border-secondary focus:ring-1 focus:ring-secondary' : 'bg-white border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary'
                                }`}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2">
                        {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
                            <button
                                key={diff}
                                onClick={() => setFilterDifficulty(diff as any)}
                                className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider border transition-all ${filterDifficulty === diff
                                    ? 'bg-secondary border-secondary text-primary shadow-lg shadow-secondary/20'
                                    : (theme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-400 hover:border-secondary' : 'bg-white border-slate-200 text-slate-500 hover:border-secondary')
                                    }`}
                            >
                                {diff}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProblems.map((problem) => (
                    <motion.div
                        key={problem.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ y: -5 }}
                        className={`flex flex-col p-6 rounded-3xl border transition-all relative overflow-hidden group ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800 hover:bg-slate-900 hover:border-slate-700' : 'bg-white border-slate-200 hover:shadow-xl hover:border-blue-100'
                            }`}
                    >
                        {/* Category Badge Floating */}
                        <div className={`absolute top-0 right-0 px-4 py-1.5 rounded-bl-2xl text-[10px] font-black uppercase tracking-widest ${theme === 'dark' ? 'bg-slate-800 text-slate-400' : 'bg-slate-50 text-slate-500'
                            }`}>
                            {problem.category}
                        </div>

                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-4">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${problem.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-500' :
                                    problem.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-500' : 'bg-rose-500/10 text-rose-500'
                                    }`}>
                                    {problem.difficulty}
                                </span>
                                {solvedProblemIds.includes(problem.id) && <CheckCircle2 size={16} className="text-emerald-500" />}
                            </div>

                            <h3 className="text-xl font-black mb-2 group-hover:text-secondary transition-colors">
                                {problem.title}
                            </h3>

                            <p className={`text-sm line-clamp-2 mb-6 font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                                {problem.description}
                            </p>
                        </div>

                        <Link
                            to={`/problem/${problem.id}`}
                            className={`w-full py-3 rounded-2xl flex items-center justify-center gap-2 font-bold transition-all ${solvedProblemIds.includes(problem.id)
                                ? (theme === 'dark' ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100')
                                : (theme === 'dark' ? 'bg-secondary text-primary hover:bg-accent' : 'bg-secondary text-primary hover:bg-accent shadow-lg shadow-secondary/20')
                                }`}
                        >
                            <Code size={18} />
                            {solvedProblemIds.includes(problem.id) ? 'Review Solution' : 'Solve Challenge'}
                        </Link>
                    </motion.div>
                ))}
            </div>

            {filteredProblems.length === 0 && (
                <div className="py-20 text-center">
                    <p className="text-slate-500 font-bold text-xl">No problems found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};
