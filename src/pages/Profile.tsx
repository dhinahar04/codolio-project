import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Flame, Star, Trophy, Target, Award, ShieldCheck, Mail, Calendar, MapPin } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export const Profile: React.FC = () => {
    const { user, theme, updateUser } = useAppStore();
    const [isEditing, setIsEditing] = React.useState(false);
    const [editName, setEditName] = React.useState(user?.name || '');
    const [editEmail, setEditEmail] = React.useState(user?.email || '');

    if (!user) return null;

    const handleSave = () => {
        updateUser(editName, editEmail);
        setIsEditing(false);
    };

    const chartData = [
        { name: 'Easy', value: user.solvedByDifficulty.Easy, color: '#10b981' },
        { name: 'Medium', value: user.solvedByDifficulty.Medium, color: '#f59e0b' },
        { name: 'Hard', value: user.solvedByDifficulty.Hard, color: '#f43f5e' },
    ].filter(d => d.value > 0);

    const displayData = chartData.length > 0 ? chartData : [
        { name: 'None', value: 1, color: theme === 'dark' ? '#1e293b' : '#e2e8f0' }
    ];

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <AnimatePresence>
                {isEditing && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
                            onClick={() => setIsEditing(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className={`relative w-full max-w-md p-8 rounded-[40px] border shadow-2xl ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
                        >
                            <h3 className="text-2xl font-black mb-6">Edit Profile</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-1.5 block">Full Name</label>
                                    <input
                                        type="text"
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        className={`w-full px-4 py-3 rounded-2xl border outline-none transition-all ${theme === 'dark' ? 'bg-slate-800 border-slate-700 focus:border-blue-500' : 'bg-slate-50 border-slate-200 focus:border-blue-500'}`}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-1.5 block">Email Address</label>
                                    <input
                                        type="email"
                                        value={editEmail}
                                        onChange={(e) => setEditEmail(e.target.value)}
                                        className={`w-full px-4 py-3 rounded-2xl border outline-none transition-all ${theme === 'dark' ? 'bg-slate-800 border-slate-700 focus:border-blue-500' : 'bg-slate-50 border-slate-200 focus:border-blue-500'}`}
                                    />
                                </div>
                            </div>
                            <div className="flex gap-3 mt-8">
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className={`flex-1 py-3 rounded-2xl font-black uppercase tracking-widest text-xs ${theme === 'dark' ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="flex-1 py-3 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 shadow-lg shadow-blue-500/30"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Left Column: User Info Card */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`lg:col-span-1 p-8 rounded-[40px] border shadow-2xl relative overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                        }`}
                >
                    {/* Decorative background circle */}
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

                    <div className="flex flex-col items-center text-center">
                        <div className={`p-1.5 rounded-[32px] bg-gradient-to-br from-secondary to-accent mb-6 shadow-xl`}>
                            <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-[28px] bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-900" />
                        </div>
                        <h2 className="text-3xl font-black mb-1">{user.name}</h2>
                        <p className="text-secondary font-bold mb-6">Pro Developer</p>

                        <div className="w-full space-y-4 text-left border-t border-slate-100 dark:border-slate-800 pt-6">
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                                    <Mail size={16} />
                                </div>
                                <span className="text-sm font-bold opacity-70">{user.email}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                                    <Calendar size={16} />
                                </div>
                                <span className="text-sm font-bold opacity-70">Joined Feb 2026</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                                    <MapPin size={16} />
                                </div>
                                <span className="text-sm font-bold opacity-70">San Francisco, CA</span>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsEditing(true)}
                            className={`mt-8 w-full py-3 rounded-2xl font-black uppercase tracking-widest text-xs transition-all ${theme === 'dark' ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}>
                            Edit Profile
                        </button>
                    </div>
                </motion.div>

                {/* Right Column: Stats and Achievements */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="grid grid-cols-2 gap-6">
                        <StatsOverviewCard title="Problems Solved" value={user.totalSolved} icon={<ShieldCheck size={24} className="text-emerald-500" />} />
                        <StatsOverviewCard title="Current Streak" value={`${user.streak} d`} icon={<Flame size={24} className="text-secondary" />} />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className={`p-10 rounded-[40px] border relative overflow-hidden ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'
                            }`}
                    >
                        <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                            <Target size={28} className="text-secondary" />
                            Learning Progress
                        </h3>

                        <div className="flex flex-col md:flex-row items-center gap-10">
                            <div className="w-full md:w-1/2 h-64 relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={displayData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={65}
                                            outerRadius={85}
                                            paddingAngle={10}
                                            dataKey="value"
                                            startAngle={90}
                                            endAngle={450}
                                        >
                                            {displayData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                    <span className="text-4xl font-black">{user.totalSolved}</span>
                                    <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest mt-1">Total Masters</span>
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 space-y-6">
                                <ProgressRow label="Easy" count={user.solvedByDifficulty.Easy} total={50} color="bg-emerald-500" theme={theme} />
                                <ProgressRow label="Medium" count={user.solvedByDifficulty.Medium} total={30} color="bg-amber-500" theme={theme} />
                                <ProgressRow label="Hard" count={user.solvedByDifficulty.Hard} total={20} color="bg-rose-500" theme={theme} />
                            </div>
                        </div>
                    </motion.div>

                    {/* Badges Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className={`p-10 rounded-[40px] border ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-xl'
                            }`}
                    >
                        <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                            <Award size={28} className="text-purple-500" />
                            Skill Badges
                        </h3>
                        <div className="flex flex-wrap gap-4">
                            <BadgeItem label="Array Master" theme={theme} icon={<Trophy className="text-secondary" />} />
                            <BadgeItem label="String Pro" theme={theme} icon={<Star className="text-secondary" />} />
                            <BadgeItem label="Recursive" theme={theme} icon={<Award className="text-accent" />} />
                            <BadgeItem label="7 Day Streak" theme={theme} icon={<Flame className="text-secondary" />} />
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const StatsOverviewCard = ({ title, value, icon }: any) => {
    const { theme } = useAppStore();
    return (
        <div className={`p-6 rounded-[32px] border transition-all hover:scale-105 duration-300 ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-lg'
            }`}>
            <div className="mb-4">{icon}</div>
            <p className="text-xs font-black uppercase text-slate-500 tracking-widest mb-1">{title}</p>
            <span className="text-3xl font-black italic">{value}</span>
        </div>
    );
};

const ProgressRow = ({ label, count, total, color, theme }: any) => {
    const percentage = (count / total) * 100;
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-end">
                <span className="text-sm font-black uppercase tracking-wider opacity-70">{label}</span>
                <span className="text-xs font-bold">{count}/{total}</span>
            </div>
            <div className={`w-full h-2.5 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full rounded-full shadow-[0_0_10px_rgba(0,0,0,0.1)] ${color}`}
                />
            </div>
        </div>
    );
};

const BadgeItem = ({ label, theme, icon }: any) => (
    <div className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border transition-colors ${theme === 'dark' ? 'bg-slate-800/50 border-slate-800 hover:border-slate-700' : 'bg-slate-50 border-slate-200 hover:border-blue-200'
        }`}>
        {icon}
        <span className="text-xs font-black tracking-tight">{label}</span>
    </div>
);
