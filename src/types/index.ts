export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type ProgrammingLanguage = 'javascript' | 'python' | 'java' | 'cpp';

export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
    streak: number;
    lastSolvedDate: string | null;
    totalSolved: number;
    solvedByDifficulty: {
        Easy: number;
        Medium: number;
        Hard: number;
    };
}

export interface TestCase {
    input: string;
    expectedOutput: string;
}

export interface Problem {
    id: string;
    title: string;
    category: string;
    description: string;
    difficulty: Difficulty;
    inputFormat: string;
    outputFormat: string;
    examples: { input: string; output: string; explanation?: string }[];
    testCases: TestCase[];
    hiddenTestCases?: TestCase[];
    templates: Record<ProgrammingLanguage, string>;
    solutions?: {
        title: string;
        approach: string;
        code: Record<ProgrammingLanguage, string>;
        complexity: {
            time: string;
            space: string;
        };
    }[];
}

export interface TestResult {
    passed: boolean;
    actualOutput: string;
    expectedOutput: string;
    input: string;
    status: 'Accepted' | 'Wrong Answer' | 'Runtime Error' | 'Compilation Error' | 'Time Limit Exceeded';
}
export interface Submission {
    id: string;
    problemId: string;
    code: string;
    language: ProgrammingLanguage;
    status: 'Accepted' | 'Wrong Answer' | 'Runtime Error' | 'Compilation Error' | 'Time Limit Exceeded';
    timestamp: string;
}
