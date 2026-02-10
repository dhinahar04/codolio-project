import { Problem, TestResult, TestCase } from '../types';

const PISTON_URL = 'https://emkc.org/api/v2/piston/execute';

const LANGUAGE_MAP: Record<string, { name: string; version: string }> = {
    python: { name: 'python', version: '3.10.0' },
    java: { name: 'java', version: '15.0.2' },
    cpp: { name: 'c++', version: '10.2.1' },
};

const getCallSnippet = (problem: Problem, argsVar: string): string => {
    const template = problem.templates.cpp || '';
    // Support nested templates and spaces in types
    const match = template.match(/([\w\s<>*&]+)\s+solve\s*\((.*)\)/);
    if (!match) return `cout << stringify(solve(${argsVar}[0])) << endl;`;

    const returnType = match[1].trim();
    const params = match[2].split(',').map(p => p.trim()).filter(p => p.length > 0);
    const callArgs = params.map((p, i) => {
        if (p.includes('vector<vector<char')) return `parseVector2DChar(${argsVar}[${i}])`;
        if (p.includes('vector<vector')) return `parseVector2D(${argsVar}[${i}])`;
        if (p.includes('vector<string')) return `parseVector<string>(${argsVar}[${i}])`;
        if (p.includes('vector<char')) return `parseVectorChar(${argsVar}[${i}])`;
        if (p.includes('vector')) return `parseVector<int>(${argsVar}[${i}])`;
        if (p.includes('string')) return `parseAsString(${argsVar}[${i}])`;
        if (p.includes('int')) return `stoi(${argsVar}[${i}])`;
        if (p.includes('bool')) return `parseAsBool(${argsVar}[${i}])`;
        return `${argsVar}[${i}]`;
    });

    if (returnType === 'void') {
        // Find the name of the first parameter to print it as the result (usual for in-place)
        const firstParamName = params[0].split(/\s+/).pop()?.replace(/[&*]/g, '') || 'result';
        return `solve(${callArgs.join(', ')}); cout << stringify(${firstParamName}) << endl;`;
    }

    return `cout << stringify(solve(${callArgs.join(', ')})) << endl;`;
};

export const executeRemoteCode = async (
    language: string,
    code: string,
    problem: Problem,
    testCases: TestCase[]
): Promise<TestResult[]> => {
    const langConfig = LANGUAGE_MAP[language];
    if (!langConfig) {
        throw new Error(`Unsupported language: ${language}`);
    }

    const testResults: TestResult[] = [];

    for (const tc of testCases) {
        const driverCode = getDriverCode(language, code, tc.input, problem);

        try {
            const response = await fetch(PISTON_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    language: langConfig.name,
                    version: langConfig.version,
                    files: [{ content: driverCode }],
                    run_timeout: 10000,
                    compile_timeout: 10000,
                }),
            });

            const data = await response.json();

            if (data.compile && data.compile.code !== 0) {
                testResults.push({
                    passed: false,
                    actualOutput: data.compile.stderr || data.compile.stdout,
                    expectedOutput: tc.expectedOutput,
                    input: tc.input,
                    status: 'Compilation Error'
                });
                continue;
            }

            if (data.run.code !== 0 && (data.run.signal === 'SIGKILL' || data.run.stderr.includes('Timeout'))) {
                testResults.push({
                    passed: false,
                    actualOutput: 'Time Limit Exceeded',
                    expectedOutput: tc.expectedOutput,
                    input: tc.input,
                    status: 'Time Limit Exceeded'
                });
                continue;
            }

            if (data.run.code !== 0) {
                testResults.push({
                    passed: false,
                    actualOutput: data.run.stderr || 'Runtime Error',
                    expectedOutput: tc.expectedOutput,
                    input: tc.input,
                    status: 'Runtime Error'
                });
                continue;
            }

            const rawOutput = data.run.stdout.trim();
            const passed = rawOutput.replace(/\s/g, '').toLowerCase() === tc.expectedOutput.replace(/\s/g, '').toLowerCase();

            testResults.push({
                passed,
                actualOutput: rawOutput,
                expectedOutput: tc.expectedOutput,
                input: tc.input,
                status: passed ? 'Accepted' : 'Wrong Answer'
            });
        } catch (error: any) {
            testResults.push({
                passed: false,
                actualOutput: `Internal Error: ${error.message}`,
                expectedOutput: tc.expectedOutput,
                input: tc.input,
                status: 'Runtime Error'
            });
        }
    }

    return testResults;
};

const getDriverCode = (language: string, userCode: string, input: string, problem: Problem): string => {
    // Safely escape the input for inclusion in a string literal
    const escapedInput = JSON.stringify(input).slice(1, -1);

    switch (language) {
        case 'python':
            return `
${userCode}
import json
import sys

def run_test():
    try:
        # Wrap input in brackets to parse as a JSON list of arguments
        args = json.loads("[${escapedInput}]")
        if 'solution' in globals():
            result = solution(*args)
            if result is None:
                print("null")
            elif isinstance(result, bool):
                print(str(result).lower())
            else:
                print(json.dumps(result, separators=(',', ':')))
        else:
            print("Error: function 'solution' not found.", file=sys.stderr)
            sys.exit(1)
    except Exception as e:
        print(f"Runtime Error: {str(e)}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    run_test()
`;
        case 'java':
            return `
import java.util.*;
import java.util.stream.*;
import java.lang.reflect.*;

public class Main {
    ${userCode.replace(/public class Solution/, 'static class Solution')}
    
    public static void main(String[] args) {
        try {
            Solution sol = new Solution();
            String rawInput = "${escapedInput}";
            
            List<String> argStrings = splitArgs(rawInput);
            Method method = findSolveMethod();
            
            Class<?>[] paramTypes = method.getParameterTypes();
            Object[] parsedArgs = new Object[paramTypes.length];
            for (int i = 0; i < paramTypes.length; i++) {
                if (i < argStrings.size()) {
                    parsedArgs[i] = parseArg(argStrings.get(i), paramTypes[i]);
                }
            }
            
            Object result = method.invoke(sol, parsedArgs);
            if (method.getReturnType() == void.class) {
                System.out.println(stringify(parsedArgs[0]));
            } else {
                System.out.println(stringify(result));
            }
            
        } catch (Throwable e) {
            Throwable target = e;
            if (e instanceof InvocationTargetException) target = ((InvocationTargetException)e).getTargetException();
            System.err.println(target.getMessage());
            target.printStackTrace(System.err);
            System.exit(1);
        }
    }

    private static Method findSolveMethod() {
        for (Method m : Solution.class.getDeclaredMethods()) {
            String name = m.getName();
            if (name.equals("solve") || name.equals("solution")) return m;
        }
        for (Method m : Solution.class.getMethods()) {
            String name = m.getName();
            if (name.equals("solve") || name.equals("solution")) return m;
        }
        throw new RuntimeException("Method 'solve' or 'solution' not found in Solution class");
    }
    
    private static List<String> splitArgs(String input) {
        List<String> args = new ArrayList<>();
        int balance = 0;
        int start = 0;
        boolean inQuotes = false;
        for (int i = 0; i < input.length(); i++) {
            char c = input.charAt(i);
            if (c == '"' && (i == 0 || input.charAt(i-1) != '\\\\')) inQuotes = !inQuotes;
            if (inQuotes) continue;
            if (c == '[' || c == '{' || c == '(') balance++;
            else if (c == ']' || c == '}' || c == ')') balance--;
            else if (c == ',' && balance == 0) {
                String sub = input.substring(start, i).trim();
                if (!sub.isEmpty()) args.add(sub);
                start = i + 1;
            }
        }
        String last = input.substring(start).trim();
        if (!last.isEmpty()) args.add(last);
        return args;
    }
    
    private static Object parseArg(String s, Class<?> type) {
        s = s.trim();
        if (s.equals("null")) return null;
        if (type == int.class || type == Integer.class) return Integer.parseInt(s);
        if (type == long.class || type == Long.class) return Long.parseLong(s);
        if (type == double.class || type == Double.class) return Double.parseDouble(s);
        if (type == boolean.class || type == Boolean.class) return Boolean.parseBoolean(s.toLowerCase());
        if (type == String.class) {
            if (s.startsWith("\"") && s.endsWith("\"")) return s.substring(1, s.length() - 1);
            if (s.startsWith("\\\"") && s.endsWith("\\\"")) return s.substring(2, s.length() - 2);
            return s;
        }
        if (type == int[].class) return parseArray1D(s);
        if (type == Integer[].class) return Arrays.stream(parseArray1D(s)).boxed().toArray(Integer[]::new);
        if (type == int[][].class) return parseArray2D(s);
        if (type == char[][].class) return parseArray2DChar(s);
        if (type == String[].class) return parseStringArray1D(s);
        if (type == List.class) return parseList(s);
        return s;
    }

    private static char[][] parseArray2DChar(String s) {
        String clean = s.trim();
        if (clean.startsWith("[") && clean.endsWith("]")) clean = clean.substring(1, clean.length()-1);
        List<String> parts = splitArgs(clean);
        char[][] res = new char[parts.size()][];
        for (int i = 0; i < parts.size(); i++) {
            String p = parts.get(i).trim();
            if (p.startsWith("[") && p.endsWith("]")) p = p.substring(1, p.length()-1);
            List<String> chars = splitArgs(p);
            res[i] = new char[chars.size()];
            for (int j = 0; j < chars.size(); j++) {
                String c = chars.get(j).trim();
                if (c.startsWith("\"") && c.endsWith("\"")) c = c.substring(1, c.length()-1);
                res[i][j] = c.charAt(0);
            }
        }
        return res;
    }

    private static int[] parseArray1D(String s) {
        String clean = s.trim();
        if (clean.startsWith("[") && clean.endsWith("]")) clean = clean.substring(1, clean.length()-1);
        clean = clean.trim();
        if (clean.isEmpty()) return new int[0];
        return Arrays.stream(clean.split(",")).map(String::trim).mapToInt(Integer::parseInt).toArray();
    }

    private static int[][] parseArray2D(String s) {
        String clean = s.trim();
        if (clean.startsWith("[") && clean.endsWith("]")) clean = clean.substring(1, clean.length()-1);
        List<String> parts = splitArgs(clean);
        int[][] res = new int[parts.size()][];
        for (int i = 0; i < parts.size(); i++) res[i] = parseArray1D(parts.get(i));
        return res;
    }

    private static String[] parseStringArray1D(String s) {
        String clean = s.trim();
        if (clean.startsWith("[") && clean.endsWith("]")) clean = clean.substring(1, clean.length()-1);
        clean = clean.trim();
        if (clean.isEmpty()) return new String[0];
        List<String> parts = splitArgs(clean);
        return parts.stream().map(it -> {
            it = it.trim();
            if (it.startsWith("\"") && it.endsWith("\"")) return it.substring(1, it.length()-1);
            if (it.startsWith("\\\"") && it.endsWith("\\\"")) return it.substring(2, it.length()-2);
            return it;
        }).toArray(String[]::new);
    }

    private static List<Object> parseList(String s) {
        String clean = s.trim();
        if (clean.startsWith("[") && clean.endsWith("]")) clean = clean.substring(1, clean.length()-1);
        if (clean.trim().isEmpty()) return new ArrayList<>();
        List<String> parts = splitArgs(clean);
        return parts.stream().map(it -> {
            it = it.trim();
            if (it.startsWith("[") || it.contains(",")) return parseList(it);
            try { return Integer.parseInt(it); } catch (Exception e) {}
            if (it.startsWith("\"") && it.endsWith("\"")) return it.substring(1, it.length()-1);
            return it;
        }).collect(Collectors.toList());
    }
    
    private static String stringify(Object res) {
        if (res == null) return "null";
        if (res instanceof int[]) return Arrays.toString((int[])res).replace(" ", "");
        if (res instanceof char[]) {
            StringBuilder sb = new StringBuilder("[");
            char[] arr = (char[])res;
            for (int i = 0; i < arr.length; i++) {
                sb.append("\"" + arr[i] + "\"");
                if (i < arr.length - 1) sb.append(",");
            }
            return sb.append("]").toString();
        }
        if (res instanceof char[][]) {
            StringBuilder sb = new StringBuilder("[");
            char[][] arr = (char[][])res;
            for (int i = 0; i < arr.length; i++) {
                sb.append(stringify(arr[i]));
                if (i < arr.length - 1) sb.append(",");
            }
            return sb.append("]").toString();
        }
        if (res instanceof int[][]) {
            StringBuilder sb = new StringBuilder("[");
            int[][] arr = (int[][])res;
            for (int i = 0; i < arr.length; i++) {
                sb.append(Arrays.toString(arr[i]).replace(" ", ""));
                if (i < arr.length - 1) sb.append(",");
            }
            return sb.append("]").toString();
        }
        if (res instanceof long[]) return Arrays.toString((long[])res).replace(" ", "");
        if (res instanceof double[]) return Arrays.toString((double[])res).replace(" ", "");
        if (res instanceof String[]) {
            return "[" + Arrays.stream((String[])res).map(s -> "\""+s+"\"").collect(Collectors.joining(",")) + "]";
        }
        if (res instanceof List) {
            List<?> list = (List<?>)res;
            return "[" + list.stream().map(Main::stringify).collect(Collectors.joining(",")) + "]";
        }
        if (res instanceof Boolean) return res.toString().toLowerCase();
        if (res instanceof String) return "\"" + res + "\"";
        return res.toString();
    }
}
`;
        case 'cpp':
            return `
#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <sstream>
#include <type_traits>
#include <cctype>

using namespace std;

${userCode}

// Stringification helpers
string stringify(int val) { return to_string(val); }
string stringify(long val) { return to_string(val); }
string stringify(long long val) { return to_string(val); }
string stringify(bool val) { return val ? "true" : "false"; }
string stringify(const string& val) { return "\\"" + val + "\\""; }
string stringify(char val) { return string("\\"") + val + "\\""; }

template<typename T>
string stringify(const vector<T>& v) {
    string res = "[";
    for(size_t i=0; i<v.size(); ++i) {
        res += stringify(v[i]);
        if(i < v.size() - 1) res += ",";
    }
    return res + "]";
}

// Parsing helpers
vector<string> splitArgs(string input) {
    vector<string> args;
    int balance = 0;
    int start = 0;
    bool inQuotes = false;
    for (int i = 0; i < (int)input.length(); i++) {
        char c = input[i];
        if (c == '"' && (i == 0 || input[i-1] != '\\\\')) inQuotes = !inQuotes;
        if (inQuotes) continue;
        if (c == '[' || c == '{' || c == '(') balance++;
        else if (c == ']' || c == '}' || c == ')') balance--;
        else if (c == ',' && balance == 0) {
            string sub = input.substr(start, i - start);
            sub.erase(0, sub.find_first_not_of(" "));
            sub.erase(sub.find_last_not_of(" ") + 1);
            if(!sub.empty()) args.push_back(sub);
            start = i + 1;
        }
    }
    string last = input.substr(start);
    last.erase(0, last.find_first_not_of(" "));
    last.erase(last.find_last_not_of(" ") + 1);
    if(!last.empty()) args.push_back(last);
    return args;
}

string parseAsString(string s) {
    s.erase(0, s.find_first_not_of(" "));
    s.erase(s.find_last_not_of(" ") + 1);
    if(s.length() >= 2 && s.front() == '"' && s.back() == '"') return s.substr(1, s.length() - 2);
    return s;
}

bool parseAsBool(string s) {
    transform(s.begin(), s.end(), s.begin(), ::tolower);
    return s.find("true") != string::npos || s == "1";
}

template<typename T>
vector<T> parseVector(string s) {
    s.erase(0, s.find_first_not_of(" ["));
    s.erase(s.find_last_not_of(" ]") + 1);
    if(s.empty()) return {};
    vector<string> parts = splitArgs(s);
    vector<T> res;
    for(auto& p : parts) {
        if constexpr (is_same_v<T, int>) res.push_back(stoi(p));
        else if constexpr (is_same_v<T, string>) res.push_back(parseAsString(p));
        else if constexpr (is_same_v<T, char>) res.push_back(parseAsString(p).front());
    }
    return res;
}

vector<char> parseVectorChar(string s) {
    return parseVector<char>(s);
}

vector<vector<int>> parseVector2D(string s) {
    s.erase(0, s.find_first_not_of(" ["));
    s.erase(s.find_last_not_of(" ]") + 1);
    if(s.empty()) return {};
    vector<string> parts = splitArgs(s);
    vector<vector<int>> res;
    for(auto& p : parts) res.push_back(parseVector<int>(p));
    return res;
}

vector<vector<char>> parseVector2DChar(string s) {
    s.erase(0, s.find_first_not_of(" ["));
    s.erase(s.find_last_not_of(" ]") + 1);
    if(s.empty()) return {};
    vector<string> parts = splitArgs(s);
    vector<vector<char>> res;
    for(auto& p : parts) res.push_back(parseVectorChar(p));
    return res;
}

int main() {
    try {
        string input = "${escapedInput}";
        vector<string> args = splitArgs(input);
        ${getCallSnippet(problem, 'args')}
    } catch (exception& e) {
        cerr << "Runtime Error: " << e.what() << endl;
        return 1;
    } catch (...) {
        cerr << "Runtime Error" << endl;
        return 1;
    }
    return 0;
}
`;
        default:
            return userCode;
    }
};
