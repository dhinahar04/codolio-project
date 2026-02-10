import React, { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { LogOut, LayoutDashboard, Flame, Moon, Sun, BookOpen, User as UserIcon, Skull } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

interface NavbarProps {
    children: React.ReactNode;
}

export const Navbar: React.FC<NavbarProps> = ({ children }) => {
    const { user, logout, theme, toggleTheme } = useAppStore();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    useEffect(() => {
        // Sync theme on mount
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    if (!user) return <>{children}</>;

    const navItems = [
        { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
        { label: 'Problems', path: '/problems', icon: <BookOpen size={18} /> },
        { label: 'Profile', path: '/profile', icon: <UserIcon size={18} /> },
    ];

    return (
        <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-950 text-slate-50' : 'bg-slate-50 text-slate-900 border-slate-200'} flex flex-col`}>
            <nav className={`border-b sticky top-0 z-50 backdrop-blur-md ${theme === 'dark' ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-white/70'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center gap-8">
                            <Link to="/dashboard" className="flex items-center gap-2 text-xl font-black transition-all group">
                                <Skull className="text-secondary group-hover:scale-110 transition-transform" />
                                <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                                    Skull code
                                </span>
                            </Link>
                            <div className="hidden md:flex items-center gap-1">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${location.pathname === item.path
                                            ? (theme === 'dark' ? 'bg-secondary/10 text-secondary' : 'bg-primary/5 text-primary')
                                            : (theme === 'dark' ? 'text-slate-400 hover:text-secondary hover:bg-slate-800' : 'text-slate-500 hover:text-primary hover:bg-slate-100')
                                            }`}
                                    >
                                        {item.icon}
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button
                                onClick={toggleTheme}
                                className={`p-2.5 rounded-xl transition-all ${theme === 'dark' ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                            >
                                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            </button>

                            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${theme === 'dark' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' : 'bg-orange-50 text-orange-600 border-orange-200'
                                }`}>
                                <Flame size={18} fill="currentColor" />
                                <span className="font-bold">{user.streak}</span>
                            </div>

                            <div className={`flex items-center gap-3 border-l pl-4 ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'}`}>
                                <Link to="/profile">
                                    <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-transparent hover:border-secondary transition-all cursor-pointer" />
                                </Link>
                                <div className="hidden sm:block">
                                    <p className="text-sm font-bold truncate max-w-[100px]">{user.name}</p>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className={`p-2 rounded-xl transition-all ${theme === 'dark' ? 'text-slate-400 hover:text-red-400 hover:bg-red-500/10' : 'text-slate-500 hover:text-red-600 hover:bg-red-50'
                                        }`}
                                    title="Logout"
                                >
                                    <LogOut size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
            <main className="flex-1">
                {children}
            </main>
        </div>
    );
};
