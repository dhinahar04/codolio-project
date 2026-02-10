import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Problem, ProgrammingLanguage, Submission } from '../types/index';
import { PROBLEMS } from '../data/problems';

interface AppState {
    user: User | null;
    isAuthenticated: boolean;
    problems: Problem[];
    solvedProblemIds: string[];
    theme: 'light' | 'dark';
    defaultLanguage: ProgrammingLanguage;
    submissions: Submission[];
    login: (name: string, email: string) => void;
    logout: () => void;
    solveProblem: (problemId: string) => void;
    updateStreak: () => void;
    toggleTheme: () => void;
    setDefaultLanguage: (lang: ProgrammingLanguage) => void;
    updateUser: (name: string, email: string) => void;
    addSubmission: (submission: Omit<Submission, 'id' | 'timestamp'>) => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            problems: PROBLEMS,
            solvedProblemIds: [],
            theme: 'dark',
            defaultLanguage: 'javascript',
            submissions: [],

            login: (name: string, email: string) => {
                const mockUser: User = {
                    id: 'user-1',
                    name,
                    email,
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
                    streak: 0,
                    lastSolvedDate: null,
                    totalSolved: 0,
                    solvedByDifficulty: { Easy: 0, Medium: 0, Hard: 0 },
                };
                set({ user: mockUser, isAuthenticated: true });
            },

            logout: () => set({ user: null, isAuthenticated: false, solvedProblemIds: [] }),

            solveProblem: (problemId: string) => {
                const { user, solvedProblemIds, problems } = get();
                if (!user || solvedProblemIds.includes(problemId)) return;

                const problem = problems.find((p) => p.id === problemId);
                if (!problem) return;

                const newSolvedProblemIds = [...solvedProblemIds, problemId];
                const newSolvedByDifficulty = { ...user.solvedByDifficulty };
                newSolvedByDifficulty[problem.difficulty]++;

                const today = new Date().toISOString().split('T')[0];
                let newStreak = user.streak;

                if (user.lastSolvedDate !== today) {
                    const yesterday = new Date();
                    yesterday.setDate(yesterday.getDate() - 1);
                    const yesterdayStr = yesterday.toISOString().split('T')[0];

                    if (user.lastSolvedDate === yesterdayStr || user.lastSolvedDate === null) {
                        newStreak++;
                    } else {
                        newStreak = 1;
                    }
                }

                set({
                    solvedProblemIds: newSolvedProblemIds,
                    user: {
                        ...user,
                        totalSolved: newSolvedProblemIds.length,
                        solvedByDifficulty: newSolvedByDifficulty,
                        streak: newStreak,
                        lastSolvedDate: today,
                    },
                });
            },

            updateStreak: () => {
                const { user } = get();
                if (!user || !user.lastSolvedDate) return;

                const today = new Date().toISOString().split('T')[0];
                const lastDate = new Date(user.lastSolvedDate);
                const currentDate = new Date(today);

                const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                if (diffDays > 1) {
                    set({ user: { ...user, streak: 0 } });
                }
            },

            toggleTheme: () => {
                const newTheme = get().theme === 'dark' ? 'light' : 'dark';
                set({ theme: newTheme });
            },

            setDefaultLanguage: (lang: ProgrammingLanguage) => {
                set({ defaultLanguage: lang });
            },

            updateUser: (name: string, email: string) => {
                const { user } = get();
                if (!user) return;
                set({
                    user: {
                        ...user,
                        name,
                        email,
                        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
                    }
                });
            },

            addSubmission: (submissionData: Omit<Submission, 'id' | 'timestamp'>) => {
                const newSubmission: Submission = {
                    ...submissionData,
                    id: `sub-${Date.now()}`,
                    timestamp: new Date().toISOString(),
                };
                set((state) => ({
                    submissions: [newSubmission, ...state.submissions],
                }));
            },
        }),
        {
            name: 'skull-code-storage',
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
                solvedProblemIds: state.solvedProblemIds,
                theme: state.theme,
                defaultLanguage: state.defaultLanguage,
                submissions: state.submissions,
            }),
        }
    )
);
