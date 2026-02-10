import React from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Flame, CheckCircle2, Trophy, BarChart3, ArrowRight, Star, Code, Zap, Target, History } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
    const { user, problems, solvedProblemIds, theme, submissions } = useAppStore();

    if (!user) return null;

    const lastSolvedSubmission = submissions.find(s => s.status === 'Accepted');
    const lastSolvedProblem = lastSolvedSubmission
        ? problems.find(p => p.id === lastSolvedSubmission.problemId)
        : null;

    const chartData = [
        { name: 'Easy', value: user.solvedByDifficulty.Easy, color: '#10b981' },
        { name: 'Medium', value: user.solvedByDifficulty.Medium, color: '#f59e0b' },
        { name: 'Hard', value: user.solvedByDifficulty.Hard, color: '#ef4444' },
    ].filter(d => d.value > 0);

    const displayData = chartData.length > 0 ? chartData : [
        { name: 'Solve More', value: 1, color: theme === 'dark' ? '#1e293b' : '#e2e8f0' }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="space-y-12"
            >
                {/* Header Section */}
                <section className="flex flex-col md:flex-row gap-8 items-center justify-between">
                    <div className="flex items-center gap-8">
                        <motion.div variants={itemVariants} className="relative">
                            <div className="w-28 h-28 rounded-[40px] p-1.5 bg-gradient-to-br from-secondary to-accent shadow-2xl">
                                <img src={user.avatar} alt={user.name} className="w-full h-full rounded-[35px] bg-white dark:bg-slate-900 border-4 border-white dark:border-slate-950" />
                            </div>
                            <div className="absolute -bottom-2 -right-2 bg-secondary text-primary p-2 rounded-2xl border-4 border-white dark:border-slate-950 shadow-xl">
                                <Flame size={20} fill="currentColor" />
                            </div>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <h1 className="text-4xl font-black mb-2 leading-none">Hello, {user.name}!</h1>
                            <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'} font-bold flex items-center gap-2`}>
                                <Zap size={16} className="text-secondary" />
                                You're in the top 5% this week. Keep it up!
                            </p>
                        </motion.div>
                    </div>

                    <Link to="/problems">
                        <motion.button
                            variants={itemVariants}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-4 bg-secondary text-primary font-black uppercase tracking-widest text-xs rounded-[32px] shadow-xl shadow-secondary/20 flex items-center gap-3"
                        >
                            Start Solving
                            <ArrowRight size={18} />
                        </motion.button>
                    </Link>
                </section>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <StatCard title="Problems Solved" value={user.totalSolved} icon={<CheckCircle2 size={24} className="text-emerald-500" />} color="emerald" theme={theme} />
                    <StatCard title="Current Streak" value={user.streak} suffix=" Days" icon={<Flame size={24} className="text-secondary" />} color="gold" theme={theme} />
                    <StatCard title="Mastery Level" value="Level 4" icon={<Star size={24} className="text-secondary" />} color="gold" theme={theme} />
                    <StatCard title="World Rank" value="#1,204" icon={<Trophy className="text-yellow-500" />} color="yellow" theme={theme} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Progress Chart */}
                    <motion.div variants={itemVariants} className={`lg:col-span-1 rounded-[40px] border p-8 flex flex-col items-center justify-center min-h-[400px] overflow-hidden relative ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-100 shadow-2xl shadow-slate-200/50'
                        }`}>
                        {/* Decorative radial gradient */}
                        <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] rounded-full pointer-events-none ${theme === 'dark' ? 'bg-blue-500/10' : 'bg-blue-500/5'}`} />

                        <h3 className="text-xl font-black mb-8 self-start flex items-center gap-3">
                            <Target size={24} className="text-blue-500" />
                            Skill Metrics
                        </h3>

                        <div className="w-full h-64 relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={displayData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={70}
                                        outerRadius={95}
                                        paddingAngle={10}
                                        dataKey="value"
                                    >
                                        {displayData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)', padding: '12px 20px' }}
                                        itemStyle={{ fontWeight: '900', textTransform: 'uppercase', fontSize: '10px', letterSpacing: '0.1em' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-4xl font-black italic">{user.totalSolved}</span>
                                <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Total Solved</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Active Problems */}
                    <motion.div variants={itemVariants} className={`lg:col-span-2 rounded-[40px] border p-10 ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-100 shadow-2xl shadow-slate-200/50'
                        }`}>
                        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                            <BarChart3 size={24} className="text-purple-500" />
                            Continue Solving
                        </h3>
                        <div className="space-y-6">
                            {problems.slice(0, 3).map((problem) => (
                                <Link to={`/problem/${problem.id}`} key={problem.id} className="block group">
                                    <div className={`flex items-center justify-between p-6 rounded-[32px] border transition-all duration-300 group-hover:translate-x-2 ${theme === 'dark' ? 'bg-slate-800/40 border-slate-800 group-hover:border-blue-500/50 group-hover:bg-slate-800' : 'bg-slate-50 border-slate-100 group-hover:border-blue-200 group-hover:bg-white group-hover:shadow-xl'
                                        }`}>
                                        <div className="flex items-center gap-6">
                                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${solvedProblemIds.includes(problem.id)
                                                ? 'bg-emerald-500/10 text-emerald-500'
                                                : 'bg-blue-500/10 text-blue-500'
                                                }`}>
                                                {solvedProblemIds.includes(problem.id) ? <CheckCircle2 size={28} /> : <Code size={28} />}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3 mb-1">
                                                    <span className={`${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'} text-[10px] font-black uppercase tracking-widest`}>
                                                        {problem.category}
                                                    </span>
                                                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${problem.difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-500' :
                                                        problem.difficulty === 'Medium' ? 'bg-amber-500/20 text-amber-500' : 'bg-rose-500/20 text-rose-500'
                                                        }`}>
                                                        {problem.difficulty}
                                                    </span>
                                                </div>
                                                <h4 className="text-xl font-black">{problem.title}</h4>
                                            </div>
                                        </div>
                                        <div className={`p-4 rounded-2xl transition-all ${theme === 'dark' ? 'bg-slate-900 text-slate-500 group-hover:bg-secondary group-hover:text-primary' : 'bg-white text-slate-400 group-hover:bg-secondary group-hover:text-primary shadow-sm'}`}>
                                            <ArrowRight size={20} />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {lastSolvedProblem && (
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-black flex items-center gap-3">
                                <History size={24} className="text-emerald-500" />
                                Recently Solved
                            </h3>
                            <Link to={`/problem/${lastSolvedProblem.id}`} className="text-xs font-black uppercase tracking-widest text-blue-500 hover:text-blue-400 transition-colors flex items-center gap-2">
                                Review Code <ArrowRight size={14} />
                            </Link>
                        </div>
                        <div className={`rounded-[40px] border p-8 flex flex-col md:flex-row items-center gap-8 ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-100 shadow-2xl shadow-slate-200/50'}`}>
                            <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center shrink-0">
                                <CheckCircle2 size={40} />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                                    <span className={`${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'} text-[10px] font-black uppercase tracking-widest`}>
                                        {lastSolvedProblem.category}
                                    </span>
                                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${lastSolvedProblem.difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-500' :
                                        lastSolvedProblem.difficulty === 'Medium' ? 'bg-amber-500/20 text-amber-500' : 'bg-rose-500/20 text-rose-500'
                                        }`}>
                                        {lastSolvedProblem.difficulty}
                                    </span>
                                </div>
                                <h4 className="text-2xl font-black mb-1">{lastSolvedProblem.title}</h4>
                                <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'} font-medium`}>
                                    Solved {new Date(lastSolvedSubmission!.timestamp).toLocaleDateString()} using {lastSolvedSubmission!.language}
                                </p>
                            </div>
                            <div className="shrink-0 w-full md:w-auto">
                                <Link to={`/problem/${lastSolvedProblem.id}`}>
                                    <button className="w-full md:w-auto px-8 py-4 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-white font-black uppercase tracking-widest text-[10px] rounded-2xl transition-all shadow-lg hover:shadow-emerald-500/20">
                                        View Submission
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

const StatCard = ({ title, value, suffix = "", icon, color, theme }: any) => {
    const colorMap: any = {
        blue: theme === 'dark' ? "from-blue-500/20 to-blue-600/5 border-blue-500/20 shadow-blue-900/10" : "from-blue-500/5 to-blue-600/10 border-blue-100 shadow-blue-100",
        emerald: theme === 'dark' ? "from-emerald-500/20 to-emerald-600/5 border-emerald-500/20 shadow-emerald-900/10" : "from-emerald-500/5 to-emerald-600/10 border-emerald-100 shadow-emerald-100",
        gold: theme === 'dark' ? "from-secondary/20 to-secondary/5 border-secondary/20 shadow-secondary/10" : "from-secondary/5 to-secondary/10 border-secondary/10 shadow-secondary/10",
        yellow: theme === 'dark' ? "from-yellow-500/20 to-yellow-600/5 border-yellow-500/20 shadow-yellow-900/10" : "from-yellow-500/5 to-yellow-600/10 border-yellow-100 shadow-yellow-100",
    };

    return (
        <motion.div
            variants={{ hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1 } }}
            className={`bg-gradient-to-br ${colorMap[color]} border rounded-[40px] p-8 transition-all hover:-translate-y-1 shadow-2xl cursor-default`}
        >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-inner ${theme === 'dark' ? 'bg-slate-900' : 'bg-white'}`}>
                {icon}
            </div>
            <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>{title}</p>
            <span className="text-4xl font-black italic">{value}{suffix}</span>
        </motion.div>
    );
};
