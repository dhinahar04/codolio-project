import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Skull, ArrowRight, Github, Mail, Lock } from 'lucide-react';

export const Login: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, theme } = useAppStore();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name && email) {
            login(name, email);
            navigate('/dashboard');
        }
    };

    return (
        <div className={`min-h-screen flex items-center justify-center p-4 overflow-hidden relative transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950 text-slate-50' : 'bg-slate-50 text-slate-900'
            }`}>
            {/* Dynamic Background Elements */}
            <div className={`absolute top-0 -left-20 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none transition-opacity duration-1000 ${theme === 'dark' ? 'opacity-100' : 'opacity-40'}`} />
            <div className={`absolute bottom-0 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none transition-opacity duration-1000 ${theme === 'dark' ? 'opacity-100' : 'opacity-40'}`} />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full max-w-md relative z-10"
            >
                <div className="text-center mb-10">
                    <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        className="inline-flex items-center justify-center p-4 bg-secondary rounded-[24px] mb-6 shadow-2xl shadow-secondary/40"
                    >
                        <Skull size={40} className="text-primary" />
                    </motion.div>
                    <h1 className="text-5xl font-black mb-2 tracking-tighter italic">Skull code</h1>
                    <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'} font-bold tracking-tight`}>
                        Elite Coding Platform for the next generation
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className={`p-10 rounded-[40px] border shadow-2xl backdrop-blur-sm ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800 shadow-black' : 'bg-white border-white shadow-slate-200'
                        }`}
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-2">Full Name</label>
                            <div className="relative group">
                                <input
                                    type="text"
                                    required
                                    placeholder="John Doe"
                                    className={`w-full pl-5 pr-4 py-4 rounded-2xl border outline-none transition-all font-bold ${theme === 'dark' ? 'bg-slate-800 border-slate-700 focus:border-secondary text-white' : 'bg-slate-50 border-slate-100 focus:border-secondary text-slate-900'
                                        }`}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-2">Email address</label>
                            <div className="relative group">
                                <Mail size={16} className="absolute right-5 top-1/2 -translate-y-1/2 opacity-30" />
                                <input
                                    type="email"
                                    required
                                    placeholder="john@example.com"
                                    className={`w-full pl-5 pr-12 py-4 rounded-2xl border outline-none transition-all font-bold ${theme === 'dark' ? 'bg-slate-800 border-slate-700 focus:border-secondary text-white' : 'bg-slate-50 border-slate-100 focus:border-secondary text-slate-900'
                                        }`}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-2">Password</label>
                            <div className="relative group">
                                <Lock size={16} className="absolute right-5 top-1/2 -translate-y-1/2 opacity-30" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className={`w-full pl-5 pr-12 py-4 rounded-2xl border outline-none transition-all font-bold ${theme === 'dark' ? 'bg-slate-800 border-slate-700 focus:border-secondary text-white' : 'bg-slate-50 border-slate-100 focus:border-secondary text-slate-900'
                                        }`}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-secondary hover:bg-accent text-primary font-black uppercase tracking-widest py-5 rounded-[24px] shadow-xl shadow-secondary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3 group"
                        >
                            Get Started <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-8 flex items-center gap-4">
                        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                        <span className="text-[10px] font-black uppercase opacity-30">or continue with</span>
                        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-4">
                        <button className={`flex items-center justify-center gap-3 py-4 rounded-2xl border font-bold transition-all ${theme === 'dark' ? 'border-slate-800 hover:bg-slate-800 text-white' : 'border-slate-100 hover:bg-slate-50 text-slate-700'
                            }`}>
                            <Github size={20} />
                            GitHub account
                        </button>
                    </div>
                </motion.div>

                <p className={`mt-8 text-center text-xs font-bold ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>
                    By continuing, you agree to our <span className="text-secondary cursor-pointer">Terms of Service</span> and <span className="text-secondary cursor-pointer">Privacy Policy</span>.
                </p>
            </motion.div>
        </div>
    );
};
