import { Problem } from '../types';

export const PROBLEMS: Problem[] = [
    {
        id: '1',
        title: 'Reverse a String',
        category: 'Strings',
        description: 'Write a function that reverses a string. The input string is given as a string S.',
        difficulty: 'Easy',
        inputFormat: 'A single string S.',
        outputFormat: 'The reversed string.',
        examples: [
            { input: '"hello"', output: '"olleh"' },
            { input: '"abc"', output: '"cba"' },
        ],
        testCases: [
            { input: '"hello"', expectedOutput: '"olleh"' },
            { input: '"abc"', expectedOutput: '"cba"' },
            { input: '"racecar"', expectedOutput: '"racecar"' },
        ],
        hiddenTestCases: [
            { input: '"a"', expectedOutput: '"a"' },
            { input: '""', expectedOutput: '""' },
            { input: '"12345"', expectedOutput: '"54321"' },
            { input: '"A man a plan a canal Panama"', expectedOutput: '"amanaP lanac a nalp a nam A"' },
            { input: '".,!?"', expectedOutput: '"?!,."' },
        ],
        templates: {
            javascript: `function solution(s) {\n  // Write your code here\n}`,
            python: `def solution(s):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public String solve(String s) {\n        // Write your code here\n        return "";\n    }\n}`,
            cpp: `#include <string>\n#include <algorithm>\nusing namespace std;\n\nstring solve(string s) {\n    // Write your code here\n    return "";\n}`,
        },
        solutions: [
            {
                title: 'Iterative Approach',
                approach: 'Using a loop to build the string in reverse order or swapping characters in-place.',
                code: {
                    javascript: `function solution(s) {\n  return s.split('').reverse().join('');\n}`,
                    python: `def solution(s):\n    return s[::-1]`,
                    java: `public class Solution {\n    public String solve(String s) {\n        return new StringBuilder(s).reverse().toString();\n    }\n}`,
                    cpp: `#include <string>\n#include <algorithm>\nusing namespace std;\n\nstring solve(string s) {\n    reverse(s.begin(), s.end());\n    return s;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(n)',
                }
            }
        ]
    },
    {
        id: '2',
        title: 'Two Sum',
        category: 'Arrays',
        description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
        difficulty: 'Medium',
        inputFormat: 'An array of integers nums and an integer target.',
        outputFormat: 'An array of two indices [i, j].',
        examples: [
            { input: '[2,7,11,15], 9', output: '[0, 1]' },
        ],
        testCases: [
            { input: '[2,7,11,15], 9', expectedOutput: '[0,1]' },
            { input: '[3,2,4], 6', expectedOutput: '[1,2]' },
            { input: '[3,3], 6', expectedOutput: '[0,1]' },
        ],
        hiddenTestCases: [
            { input: '[1,2,3], 5', expectedOutput: '[1,2]' },
            { input: '[0,4,3,0], 0', expectedOutput: '[0,3]' },
            { input: '[-1,-2,-3,-4,-5], -8', expectedOutput: '[2,4]' },
            { input: '[10,20,30,40,50], 90', expectedOutput: '[3,4]' },
            { input: '[1,5,5,11], 10', expectedOutput: '[1,2]' },
        ],
        templates: {
            javascript: `function solution(nums, target) {\n  // Write your code here\n}`,
            python: `def solution(nums, target):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public int[] solve(int[] nums, int target) {\n        // Write your code here\n        return new int[0];\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums, int target) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Hash Map (One Pass)',
                approach: 'Use a hash map to store the indices of elements we have already seen. For each element, check if the complement (target - num) exists in the map.',
                code: {
                    javascript: `function solution(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
                    python: `def solution(nums, target):\n    prevMap = {}\n    for i, n in enumerate(nums):\n        diff = target - n\n        if diff in prevMap:\n            return [prevMap[diff], i]\n        prevMap[n] = i\n    return []`,
                    java: `import java.util.*;\npublic class Solution {\n    public int[] solve(int[] nums, int target) {\n        Map<Integer, Integer> prevMap = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (prevMap.containsKey(diff)) {\n                return new int[] { prevMap.get(diff), i };\n            }\n            prevMap.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`,
                    cpp: `#include <vector>\n#include <unordered_map>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums, int target) {\n    unordered_map<int, int> prevMap;\n    for (int i = 0; i < nums.size(); i++) {\n        int diff = target - nums[i];\n        if (prevMap.find(diff) != prevMap.end()) {\n            return {prevMap[diff], i};\n        }\n        prevMap[nums[i]] = i;\n    }\n    return {};\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(n)',
                }
            }
        ]
    },
    {
        id: '3',
        title: 'Palindrome Number',
        category: 'Math',
        description: 'Given an integer x, return true if x is a palindrome, and false otherwise.',
        difficulty: 'Easy',
        inputFormat: 'An integer x.',
        outputFormat: 'Boolean.',
        examples: [
            { input: '121', output: 'true' },
            { input: '-121', output: 'false' },
        ],
        testCases: [
            { input: '121', expectedOutput: 'true' },
            { input: '-121', expectedOutput: 'false' },
            { input: '10', expectedOutput: 'false' },
        ],
        hiddenTestCases: [
            { input: '0', expectedOutput: 'true' },
            { input: '11', expectedOutput: 'true' },
            { input: '12321', expectedOutput: 'true' },
            { input: '123321', expectedOutput: 'true' },
            { input: '123456', expectedOutput: 'false' },
        ],
        templates: {
            javascript: `function solution(x) {\n  // Write your code here\n}`,
            python: `def solution(x):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public boolean solve(int x) {\n        // Write your code here\n        return false;\n    }\n}`,
            cpp: `using namespace std;\n\nbool solve(int x) {\n    // Write your code here\n    return false;\n}`,
        },
        solutions: [
            {
                title: 'String Reversal',
                approach: 'Convert the integer to a string and check if it is equal to its reverse.',
                code: {
                    javascript: `function solution(x) {\n  const s = x.toString();\n  return s === s.split('').reverse().join('');\n}`,
                    python: `def solution(x):\n    s = str(x)\n    return s == s[::-1]`,
                    java: `public class Solution {\n    public boolean solve(int x) {\n        String s = String.valueOf(x);\n        return s.equals(new StringBuilder(s).reverse().toString());\n    }\n}`,
                    cpp: `#include <string>\n#include <algorithm>\nusing namespace std;\n\nbool solve(int x) {\n    string s = to_string(x);\n    string r = s;\n    reverse(r.begin(), r.end());\n    return s == r;\n}`,
                },
                complexity: {
                    time: 'O(log n)',
                    space: 'O(log n)',
                }
            }
        ]
    },
    {
        id: '4',
        title: 'Fibonacci Number',
        category: 'Math',
        description: 'The Fibonacci numbers form a sequence such that each number is the sum of the two preceding ones, starting from 0 and 1.',
        difficulty: 'Easy',
        inputFormat: 'An integer n.',
        outputFormat: 'Integer.',
        examples: [
            { input: '2', output: '1' },
            { input: '4', output: '3' },
        ],
        testCases: [
            { input: '0', expectedOutput: '0' },
            { input: '1', expectedOutput: '1' },
            { input: '2', expectedOutput: '1' },
            { input: '4', expectedOutput: '3' },
            { input: '10', expectedOutput: '55' },
        ],
        hiddenTestCases: [
            { input: '5', expectedOutput: '5' },
            { input: '6', expectedOutput: '8' },
            { input: '7', expectedOutput: '13' },
            { input: '8', expectedOutput: '21' },
            { input: '30', expectedOutput: '832040' },
        ],
        templates: {
            javascript: `function solution(n) {\n  // Write your code here\n}`,
            python: `def solution(n):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int n) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `using namespace std;\n\nint solve(int n) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Iterative Approach',
                approach: 'Use two variables to keep track of the last two Fibonacci numbers and iterate up to n.',
                code: {
                    javascript: `function solution(n) {\n  if (n <= 1) return n;\n  let a = 0, b = 1;\n  for (let i = 2; i <= n; i++) {\n    [a, b] = [b, a + b];\n  }\n  return b;\n}`,
                    python: `def solution(n):\n    if n <= 1: return n\n    a, b = 0, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b`,
                    java: `public class Solution {\n    public int solve(int n) {\n        if (n <= 1) return n;\n        int a = 0, b = 1;\n        for (int i = 2; i <= n; i++) {\n            int temp = a + b;\n            a = b;\n            b = temp;\n        }\n        return b;\n    }\n}`,
                    cpp: `using namespace std;\n\nint solve(int n) {\n    if (n <= 1) return n;\n    int a = 0, b = 1;\n    for (int i = 2; i <= n; i++) {\n        int temp = a + b;\n        a = b;\n        b = temp;\n    }\n    return b;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                }
            }
        ]
    },
    {
        id: '5',
        title: 'Valid Parentheses',
        category: 'Stack',
        description: 'Given a string containing just the characters "(", ")", "{", "}", "[" and "]", determine if the input string is valid.',
        difficulty: 'Easy',
        inputFormat: 'A string s.',
        outputFormat: 'Boolean.',
        examples: [
            { input: '"()"', output: 'true' },
            { input: '"()[]{}"', output: 'true' },
            { input: '"(]"', output: 'false' },
        ],
        testCases: [
            { input: '"()"', expectedOutput: 'true' },
            { input: '"()[]{}"', expectedOutput: 'true' },
            { input: '"(]"', expectedOutput: 'false' },
            { input: '"([)]"', expectedOutput: 'false' },
            { input: '"{[]}"', expectedOutput: 'true' },
        ],
        hiddenTestCases: [
            { input: '""', expectedOutput: 'true' },
            { input: '"["', expectedOutput: 'false' },
            { input: '"]"', expectedOutput: 'false' },
            { input: '"((()))"', expectedOutput: 'true' },
            { input: '"({[([])]})"', expectedOutput: 'true' },
        ],
        templates: {
            javascript: `function solution(s) {\n  // Write your code here\n}`,
            python: `def solution(s):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public boolean solve(String s) {\n        // Write your code here\n        return false;\n    }\n}`,
            cpp: `#include <stack>\n#include <string>\nusing namespace std;\n\nbool solve(string s) {\n    // Write your code here\n    return false;\n}`,
        },
        solutions: [
            {
                title: 'Stack-based Approach',
                approach: 'Use a stack to keep track of opening brackets and pop them when a matching closing bracket is found.',
                code: {
                    javascript: `function solution(s) {\n  const stack = [];\n  const Map = { ")": "(", "}": "{", "]": "[" };\n  for (let char of s) {\n    if (char in Map) {\n      if (stack.length && stack[stack.length - 1] === Map[char]) {\n        stack.pop();\n      } else {\n        return false;\n      }\n    } else {\n      stack.push(char);\n    }\n  }\n  return stack.length === 0;\n}`,
                    python: `def solution(s):\n    stack = []\n    Map = {")": "(", "}": "{", "]": "["}\n    for char in s:\n        if char in Map:\n            if stack and stack[-1] == Map[char]:\n                stack.pop()\n            else:\n                return False\n        else:\n            stack.append(char)\n    return not stack`,
                    java: `import java.util.*;\npublic class Solution {\n    public boolean solve(String s) {\n        Stack<Character> stack = new Stack<>();\n        Map<Character, Character> map = new HashMap<>();\n        map.put(')', '('); map.put('}', '{'); map.put(']', '[');\n        for (char c : s.toCharArray()) {\n            if (map.containsKey(c)) {\n                if (!stack.isEmpty() && stack.peek() == map.get(c)) {\n                    stack.pop();\n                } else {\n                    return false;\n                }\n            } else {\n                stack.push(c);\n            }\n        }\n        return stack.isEmpty();\n    }\n}`,
                    cpp: `#include <stack>\n#include <string>\n#include <unordered_map>\nusing namespace std;\n\nbool solve(string s) {\n    stack<char> st;\n    unordered_map<char, char> m = {{')', '('}, {'}', '{'}, {']', '['}};\n    for (char c : s) {\n        if (m.count(c)) {\n            if (!st.empty() && st.top() == m[c]) {\n                st.pop();\n            } else {\n                return false;\n            }\n        } else {\n            st.push(c);\n        }\n    }\n    return st.empty();\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(n)',
                }
            }
        ]
    },
    {
        id: '6',
        title: 'Contains Duplicate',
        category: 'Arrays',
        description: 'Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.',
        difficulty: 'Easy',
        inputFormat: 'Array of integers.',
        outputFormat: 'Boolean.',
        examples: [
            { input: '[1,2,3,1]', output: 'true' },
            { input: '[1,2,3,4]', output: 'false' },
        ],
        testCases: [
            { input: '[1,2,3,1]', expectedOutput: 'true' },
            { input: '[1,2,3,4]', expectedOutput: 'false' },
            { input: '[1,1,1,3,3,4,3,2,4,2]', expectedOutput: 'true' },
        ],
        hiddenTestCases: [
            { input: '[]', expectedOutput: 'false' },
            { input: '[1]', expectedOutput: 'false' },
            { input: '[1,1]', expectedOutput: 'true' },
            { input: '[0,4,5,0]', expectedOutput: 'true' },
            { input: '[1,2,3,4,5,6,7,8,9,0]', expectedOutput: 'false' },
        ],
        templates: {
            javascript: `function solution(nums) {\n  // Write your code here\n}`,
            python: `def solution(nums):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public boolean solve(int[] nums) {\n        // Write your code here\n        return false;\n    }\n}`,
            cpp: `#include <vector>\n#include <unordered_set>\nusing namespace std;\n\nbool solve(vector<int>& nums) {\n    // Write your code here\n    return false;\n}`,
        },
        solutions: [
            {
                title: 'Hash Set',
                approach: 'Use a hash set to store seen numbers. If a number is already in the set, a duplicate exists.',
                code: {
                    javascript: `function solution(nums) {\n  const set = new Set();\n  for (let num of nums) {\n    if (set.has(num)) return true;\n    set.add(num);\n  }\n  return false;\n}`,
                    python: `def solution(nums):\n    return len(nums) != len(set(nums))`,
                    java: `import java.util.*;\npublic class Solution {\n    public boolean solve(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int num : nums) {\n            if (set.contains(num)) return true;\n            set.add(num);\n        }\n        return false;\n    }\n}`,
                    cpp: `#include <vector>\n#include <unordered_set>\nusing namespace std;\n\nbool solve(vector<int>& nums) {\n    unordered_set<int> set;\n    for (int num : nums) {\n        if (set.count(num)) return true;\n        set.insert(num);\n    }\n    return false;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(n)',
                }
            }
        ]
    },
    {
        id: '7',
        title: 'Valid Anagram',
        category: 'Strings',
        description: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise.',
        difficulty: 'Easy',
        inputFormat: 'Two strings s and t.',
        outputFormat: 'Boolean.',
        examples: [
            { input: '"anagram", "nagaram"', output: 'true' },
            { input: '"rat", "car"', output: 'false' },
        ],
        testCases: [
            { input: '"anagram", "nagaram"', expectedOutput: 'true' },
            { input: '"rat", "car"', expectedOutput: 'false' },
            { input: '"a", "ab"', expectedOutput: 'false' },
        ],
        hiddenTestCases: [
            { input: '"awesome", "asweome"', expectedOutput: 'true' },
            { input: '"listen", "silent"', expectedOutput: 'true' },
            { input: '"hello", "world"', expectedOutput: 'false' },
            { input: '"abc", "def"', expectedOutput: 'false' },
            { input: '"aacc", "ccac"', expectedOutput: 'false' },
        ],
        templates: {
            javascript: `function solution(s, t) {\n  // Write your code here\n}`,
            python: `def solution(s, t):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public boolean solve(String s, String t) {\n        // Write your code here\n        return false;\n    }\n}`,
            cpp: `#include <string>\n#include <algorithm>\nusing namespace std;\n\nbool solve(string s, string t) {\n    // Write your code here\n    return false;\n}`,
        },
        solutions: [
            {
                title: 'Frequency Counter',
                approach: 'Use an array or hash map to count the frequency of each character in both strings and compare them.',
                code: {
                    javascript: `function solution(s, t) {\n  if (s.length !== t.length) return false;\n  const count = {};\n  for (let char of s) count[char] = (count[char] || 0) + 1;\n  for (let char of t) {\n    if (!count[char]) return false;\n    count[char]--;\n  }\n  return true;\n}`,
                    python: `from collections import Counter\ndef solution(s, t):\n    return Counter(s) == Counter(t)`,
                    java: `import java.util.*;\npublic class Solution {\n    public boolean solve(String s, String t) {\n        if (s.length() != t.length()) return false;\n        int[] counts = new int[26];\n        for (char c : s.toCharArray()) counts[c - 'a']++;\n        for (char c : t.toCharArray()) {\n            if (--counts[c - 'a'] < 0) return false;\n        }\n        return true;\n    }\n}`,
                    cpp: `#include <string>\n#include <vector>\nusing namespace std;\n\nbool solve(string s, string t) {\n    if (s.length() != t.length()) return false;\n    vector<int> counts(26, 0);\n    for (char c : s) counts[c - 'a']++;\n    for (char c : t) {\n        if (--counts[c - 'a'] < 0) return false;\n    }\n    return true;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '8',
        title: 'Binary Search',
        category: 'Algorithms',
        description: 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.',
        difficulty: 'Easy',
        inputFormat: 'Array nums and target.',
        outputFormat: 'Index or -1.',
        examples: [
            { input: '[-1,0,3,5,9,12], 9', output: '4' },
            { input: '[-1,0,3,5,9,12], 2', output: '-1' },
        ],
        testCases: [
            { input: '[-1,0,3,5,9,12], 9', expectedOutput: '4' },
            { input: '[-1,0,3,5,9,12], 2', expectedOutput: '-1' },
            { input: '[5], 5', expectedOutput: '0' },
        ],
        hiddenTestCases: [
            { input: '[2,5], 5', expectedOutput: '1' },
            { input: '[2,5], 2', expectedOutput: '0' },
            { input: '[2,5], 0', expectedOutput: '-1' },
            { input: '[1,2,3,4,5,6,7,8,9,10], 10', expectedOutput: '9' },
            { input: '[1,2,3,4,5,6,7,8,9,10], 1', expectedOutput: '0' },
        ],
        templates: {
            javascript: `function solution(nums, target) {\n  // Write your code here\n}`,
            python: `def solution(nums, target):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int[] nums, int target) {\n        // Write your code here\n        return -1;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int>& nums, int target) {\n    // Write your code here\n    return -1;\n}`,
        },
        solutions: [
            {
                title: 'Iterative Binary Search',
                approach: 'Use two pointers, left and right, to narrow down the search range in each step.',
                code: {
                    javascript: `function solution(nums, target) {\n  let left = 0, right = nums.length - 1;\n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) left = mid + 1;\n    else right = mid - 1;\n  }\n  return -1;\n}`,
                    python: `def solution(nums, target):\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target: return mid\n        if nums[mid] < target: left = mid + 1\n        else: right = mid - 1\n    return -1`,
                    java: `public class Solution {\n    public int solve(int[] nums, int target) {\n        int left = 0, right = nums.length - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n}`,
                    cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int>& nums, int target) {\n    int left = 0, right = nums.size() - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}`,
                },
                complexity: {
                    time: 'O(log n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '9',
        title: 'Climbing Stairs',
        category: 'Dynamic Programming',
        description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
        difficulty: 'Easy',
        inputFormat: 'Integer n.',
        outputFormat: 'Integer.',
        examples: [
            { input: '2', output: '2' },
            { input: '3', output: '3' },
        ],
        testCases: [
            { input: '2', expectedOutput: '2' },
            { input: '3', expectedOutput: '3' },
            { input: '5', expectedOutput: '8' },
        ],
        hiddenTestCases: [
            { input: '1', expectedOutput: '1' },
            { input: '4', expectedOutput: '5' },
            { input: '6', expectedOutput: '13' },
            { input: '10', expectedOutput: '89' },
            { input: '20', expectedOutput: '10946' },
        ],
        templates: {
            javascript: `function solution(n) {\n  // Write your code here\n}`,
            python: `def solution(n):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int n) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `using namespace std;\n\nint solve(int n) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Iterative Dynamic Programming',
                approach: 'The number of ways to reach step n is the sum of ways to reach step n-1 and n-2. Use two variables to store previous results.',
                code: {
                    javascript: `function solution(n) {\n  if (n <= 2) return n;\n  let a = 1, b = 2;\n  for (let i = 3; i <= n; i++) {\n    [a, b] = [b, a + b];\n  }\n  return b;\n}`,
                    python: `def solution(n):\n    if n <= 2: return n\n    a, b = 1, 2\n    for _ in range(3, n + 1):\n        a, b = b, a + b\n    return b`,
                    java: `public class Solution {\n    public int solve(int n) {\n        if (n <= 2) return n;\n        int a = 1, b = 2;\n        for (int i = 3; i <= n; i++) {\n            int temp = a + b;\n            a = b;\n            b = temp;\n        }\n        return b;\n    }\n}`,
                    cpp: `using namespace std;\n\nint solve(int n) {\n    if (n <= 2) return n;\n    int a = 1, b = 2;\n    for (int i = 3; i <= n; i++) {\n        int temp = a + b;\n        a = b;\n        b = temp;\n    }\n    return b;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '10',
        title: 'Single Number',
        category: 'Bit Manipulation',
        description: 'Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.',
        difficulty: 'Easy',
        inputFormat: 'Array nums.',
        outputFormat: 'The single number.',
        examples: [
            { input: '[2,2,1]', output: '1' },
            { input: '[4,1,2,1,2]', output: '4' },
        ],
        testCases: [
            { input: '[2,2,1]', expectedOutput: '1' },
            { input: '[4,1,2,1,2]', expectedOutput: '4' },
            { input: '[1]', expectedOutput: '1' },
        ],
        hiddenTestCases: [
            { input: '[0,1,0]', expectedOutput: '1' },
            { input: '[17,12,12]', expectedOutput: '17' },
            { input: '[4,5,4,2,2]', expectedOutput: '5' },
            { input: '[-1,-1,-2]', expectedOutput: '-2' },
            { input: '[1,1,2,2,3,3,4]', expectedOutput: '4' },
        ],
        templates: {
            javascript: `function solution(nums) {\n  // Write your code here\n}`,
            python: `def solution(nums):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int[] nums) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'XOR Bit Manipulation',
                approach: 'XORing a number with itself result in 0. XORing all numbers in the array will leave only the single number.',
                code: {
                    javascript: `function solution(nums) {\n  return nums.reduce((acc, num) => acc ^ num, 0);\n}`,
                    python: `from functools import reduce\nimport operator\ndef solution(nums):\n    return reduce(operator.xor, nums)`,
                    java: `public class Solution {\n    public int solve(int[] nums) {\n        int res = 0;\n        for (int n : nums) res ^= n;\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    int res = 0;\n    for (int n : nums) res ^= n;\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '11',
        title: 'Fizz Buzz',
        category: 'Algorithms',
        description: 'Given an integer n, return a string array answer (1-indexed) where answer[i] is "FizzBuzz" if i is divisible by 3 and 5, "Fizz" if i is divisible by 3, "Buzz" if i is divisible by 5, and i if none of the above.',
        difficulty: 'Easy',
        inputFormat: 'Integer n.',
        outputFormat: 'Array of strings.',
        examples: [
            { input: '3', output: '["1","2","Fizz"]' },
        ],
        testCases: [
            { input: '3', expectedOutput: '["1","2","Fizz"]' },
            { input: '5', expectedOutput: '["1","2","Fizz","4","Buzz"]' },
            { input: '15', expectedOutput: '["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]' },
        ],
        hiddenTestCases: [
            { input: '1', expectedOutput: '["1"]' },
            { input: '0', expectedOutput: '[]' },
            { input: '6', expectedOutput: '["1","2","Fizz","4","Buzz","Fizz"]' },
            { input: '10', expectedOutput: '["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz"]' },
            { input: '30', expectedOutput: '["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz","16","17","Fizz","19","Buzz","Fizz","22","23","Fizz","Buzz","26","Fizz","28","29","FizzBuzz"]' },
        ],
        templates: {
            javascript: `function solution(n) {\n  // Write your code here\n}`,
            python: `def solution(n):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public List<String> solve(int n) {\n        // Write your code here\n        return new ArrayList<>();\n    }\n}`,
            cpp: `#include <vector>\n#include <string>\nusing namespace std;\n\nvector<string> solve(int n) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Naive Conditionals',
                approach: 'Iterate from 1 to n and use if-else conditions to check divisibility by 3, 5, or both.',
                code: {
                    javascript: `function solution(n) {\n  const res = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) res.push("FizzBuzz");\n    else if (i % 3 === 0) res.push("Fizz");\n    else if (i % 5 === 0) res.push("Buzz");\n    else res.push(i.toString());\n  }\n  return res;\n}`,
                    python: `def solution(n):\n    res = []\n    for i in range(1, n + 1):\n        if i % 15 == 0: res.append("FizzBuzz")\n        elif i % 3 == 0: res.append("Fizz")\n        elif i % 5 == 0: res.append("Buzz")\n        else: res.append(str(i))\n    return res`,
                    java: `import java.util.*;\npublic class Solution {\n    public List<String> solve(int n) {\n        List<String> res = new ArrayList<>();\n        for (int i = 1; i <= n; i++) {\n            if (i % 15 == 0) res.add("FizzBuzz");\n            else if (i % 3 == 0) res.add("Fizz");\n            else if (i % 5 == 0) res.add("Buzz");\n            else res.add(String.valueOf(i));\n        }\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\n#include <string>\nusing namespace std;\n\nvector<string> solve(int n) {\n    vector<string> res;\n    for (int i = 1; i <= n; i++) {\n        if (i % 15 == 0) res.push_back("FizzBuzz");\n        else if (i % 3 == 0) res.push_back("Fizz");\n        else if (i % 5 == 0) res.push_back("Buzz");\n        else res.push_back(to_string(i));\n    }\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '12',
        title: 'Word Pattern',
        category: 'Hash Map',
        description: 'Given a pattern and a string s, find if s follows the same pattern.',
        difficulty: 'Easy',
        inputFormat: 'Pattern and string s.',
        outputFormat: 'Boolean.',
        examples: [
            { input: '"abba", "dog cat cat dog"', output: 'true' },
        ],
        testCases: [
            { input: '"abba", "dog cat cat dog"', expectedOutput: 'true' },
            { input: '"abba", "dog cat cat fish"', expectedOutput: 'false' },
        ],
        hiddenTestCases: [
            { input: '"aaaa", "dog dog dog dog"', expectedOutput: 'true' },
            { input: '"abba", "dog dog dog dog"', expectedOutput: 'false' },
            { input: '"abc", "dog cat fish"', expectedOutput: 'true' },
            { input: '"abc", "dog cat dog"', expectedOutput: 'false' },
            { input: '"word", "w o r d"', expectedOutput: 'true' },
        ],
        templates: {
            javascript: `function solution(pattern, s) {\n  // Write your code here\n}`,
            python: `def solution(pattern, s):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public boolean solve(String pattern, String s) {\n        // Write your code here\n        return false;\n    }\n}`,
            cpp: `#include <string>\n#include <vector>\n#include <sstream>\n#include <unordered_map>\nusing namespace std;\n\nbool solve(string pattern, string s) {\n    // Write your code here\n    return false;\n}`,
        },
        solutions: [
            {
                title: 'Double Hash Map',
                approach: 'Use two hash maps to create a bijection between characters in pattern and words in s.',
                code: {
                    javascript: `function solution(pattern, s) {\n  const words = s.split(' ');\n  if (words.length !== pattern.length) return false;\n  const charToWord = new Map();\n  const wordToChar = new Map();\n  for (let i = 0; i < pattern.length; i++) {\n    const char = pattern[i], word = words[i];\n    if (charToWord.has(char) && charToWord.get(char) !== word) return false;\n    if (wordToChar.has(word) && wordToChar.get(word) !== char) return false;\n    charToWord.set(char, word);\n    wordToChar.set(word, char);\n  }\n  return true;\n}`,
                    python: `def solution(pattern, s):\n    words = s.split()\n    if len(words) != len(pattern): return False\n    return len(set(zip(pattern, words))) == len(set(pattern)) == len(set(words))`,
                    java: `import java.util.*;\npublic class Solution {\n    public boolean solve(String pattern, String s) {\n        String[] words = s.split(" ");\n        if (words.length != pattern.length()) return false;\n        Map<Character, String> charToWord = new HashMap<>();\n        Map<String, Character> wordToChar = new HashMap<>();\n        for (int i = 0; i < words.length; i++) {\n            char c = pattern.charAt(i);\n            String w = words[i];\n            if (charToWord.containsKey(c) && !charToWord.get(c).equals(w)) return false;\n            if (wordToChar.containsKey(w) && wordToChar.get(w) != c) return false;\n            charToWord.put(c, w);\n            wordToChar.put(w, c);\n        }\n        return true;\n    }\n}`,
                    cpp: `#include <string>\n#include <vector>\n#include <sstream>\n#include <unordered_map>\nusing namespace std;\n\nbool solve(string pattern, string s) {\n    vector<string> words;\n    stringstream ss(s);\n    string word;\n    while (ss >> word) words.push_back(word);\n    if (words.size() != pattern.length()) return false;\n    unordered_map<char, string> charToWord;\n    unordered_map<string, char> wordToChar;\n    for (int i = 0; i < words.size(); i++) {\n        char c = pattern[i];\n        string w = words[i];\n        if (charToWord.count(c) && charToWord[c] != w) return false;\n        if (wordToChar.count(w) && wordToChar[w] != c) return false;\n        charToWord[c] = w;\n        wordToChar[w] = c;\n    }\n    return true;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(n)',
                },
            },
        ],
    },
    {
        id: '13',
        title: 'Middle of the Linked List',
        category: 'Linked List',
        description: 'Given the head of a singly linked list, return the middle node of the linked list.',
        difficulty: 'Easy',
        inputFormat: 'Array representing a linked list.',
        outputFormat: 'Array starting from the middle node.',
        examples: [
            { input: '[1,2,3,4,5]', output: '[3,4,5]' },
        ],
        testCases: [
            { input: '[1,2,3,4,5]', expectedOutput: '[3,4,5]' },
            { input: '[1,2,3,4,5,6]', expectedOutput: '[4,5,6]' },
        ],
        hiddenTestCases: [
            { input: '[1]', expectedOutput: '[1]' },
            { input: '[1,2]', expectedOutput: '[2]' },
            { input: '[1,2,3]', expectedOutput: '[2,3]' },
            { input: '[1,2,3,4]', expectedOutput: '[3,4]' },
            { input: '[]', expectedOutput: '[]' },
        ],
        templates: {
            javascript: `function solution(head) {\n  // Write your code here\n}`,
            python: `def solution(head):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int[] solve(int[] head) {\n        // Write your code here\n        return new int[0];\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int>& head) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Fast and Slow Pointers',
                approach: 'Use two pointers, one moving twice as fast as the other. When the fast pointer reaches the end, the slow pointer will be at the middle.',
                code: {
                    javascript: `function solution(head) {\n  let slow = 0, fast = 0;\n  while (fast < head.length) {\n    if (fast + 1 >= head.length) break;\n    slow++;\n    fast += 2;\n  }\n  return head.slice(slow);\n}`,
                    python: `def solution(head):\n    slow = fast = 0\n    while fast < len(head) and fast + 1 < len(head):\n        slow += 1\n        fast += 2\n    return head[slow:]`,
                    java: `public class Solution {\n    public int[] solve(int[] head) {\n        int slow = 0, fast = 0;\n        while (fast < head.length && fast + 1 < head.length) {\n            slow++;\n            fast += 2;\n        }\n        int[] res = new int[head.length - slow];\n        System.arraycopy(head, slow, res, 0, res.length);\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int>& head) {\n    int slow = 0, fast = 0;\n    while (fast < head.size() && fast + 1 < head.size()) {\n        slow++;\n        fast += 2;\n    }\n    return vector<int>(head.begin() + slow, head.end());\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '14',
        title: 'Max Depth of Binary Tree',
        category: 'Trees',
        description: 'Given the root of a binary tree, return its maximum depth.',
        difficulty: 'Easy',
        inputFormat: 'Level-order traversal array of a tree.',
        outputFormat: 'Integer depth.',
        examples: [
            { input: '[3,9,20,null,null,15,7]', output: '3' },
        ],
        testCases: [
            { input: '[3,9,20,null,null,15,7]', expectedOutput: '3' },
            { input: '[1,null,2]', expectedOutput: '2' },
        ],
        hiddenTestCases: [
            { input: '[]', expectedOutput: '0' },
            { input: '[1]', expectedOutput: '1' },
            { input: '[1,2,3,4,5,6,7]', expectedOutput: '3' },
            { input: '[1,null,2,null,3,null,4]', expectedOutput: '4' },
            { input: '[3,2,null,1,null]', expectedOutput: '3' },
        ],
        templates: {
            javascript: `function solution(root) {\n  // Write your code here\n}`,
            python: `def solution(root):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(Integer[] root) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int> root) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Recursive DFS',
                approach: 'Recursively calculate the depth of left and right subtrees and take the maximum.',
                code: {
                    javascript: `function solution(root) {\n  if (!root || root.length === 0 || root[0] === null) return 0;\n  function getDepth(idx) {\n    if (idx >= root.length || root[idx] === null) return 0;\n    return 1 + Math.max(getDepth(2 * idx + 1), getDepth(2 * idx + 2));\n  }\n  return getDepth(0);\n}`,
                    python: `def solution(root):\n    if not root: return 0\n    def getDepth(idx):\n        if idx >= len(root) or root[idx] is None: return 0\n        return 1 + max(getDepth(2 * idx + 1), getDepth(2 * idx + 2))\n    return getDepth(0)`,
                    java: `public class Solution {\n    public int solve(Integer[] root) {\n        if (root == null || root.length == 0 || root[0] == null) return 0;\n        return getDepth(root, 0);\n    }\n    private int getDepth(Integer[] root, int idx) {\n        if (idx >= root.length || root[idx] == null) return 0;\n        return 1 + Math.max(getDepth(root, 2 * idx + 1), getDepth(root, 2 * idx + 2));\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint getDepth(vector<int>& root, int idx) {\n    if (idx >= root.size() || root[idx] == -1) return 0;\n    return 1 + max(getDepth(root, 2 * idx + 1), getDepth(root, 2 * idx + 2));\n}\n\nint solve(vector<int> root) {\n    if (root.empty()) return 0;\n    return getDepth(root, 0);\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(h)',
                },
            },
        ],
    },
    {
        id: '15',
        title: 'Valid Palindrome',
        category: 'Strings',
        description: 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.',
        difficulty: 'Easy',
        inputFormat: 'A string s.',
        outputFormat: 'Boolean.',
        examples: [
            { input: '"A man, a plan, a canal: Panama"', output: 'true' },
        ],
        testCases: [
            { input: '"A man, a plan, a canal: Panama"', expectedOutput: 'true' },
            { input: '"race a car"', expectedOutput: 'false' },
            { input: '" "', expectedOutput: 'true' },
        ],
        hiddenTestCases: [
            { input: '""', expectedOutput: 'true' },
            { input: '"ab_a"', expectedOutput: 'true' },
            { input: '"0P"', expectedOutput: 'false' },
            { input: '"aba"', expectedOutput: 'true' },
            { input: '"12321"', expectedOutput: 'true' },
        ],
        templates: {
            javascript: `function solution(s) {\n  // Write your code here\n}`,
            python: `def solution(s):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public boolean solve(String s) {\n        // Write your code here\n        return false;\n    }\n}`,
            cpp: `#include <string>\nusing namespace std;\n\nbool solve(string s) {\n    // Write your code here\n    return false;\n}`,
        },
        solutions: [
            {
                title: 'Two Pointers',
                approach: 'Filter out non-alphanumeric characters and use two pointers to compare characters from both ends.',
                code: {
                    javascript: `function solution(s) {\n  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');\n  let i = 0, j = clean.length - 1;\n  while (i < j) {\n    if (clean[i++] !== clean[j--]) return false;\n  }\n  return true;\n}`,
                    python: `def solution(s):\n    clean = "".join(char.lower() for char in s if char.isalnum())\n    return clean == clean[::-1]`,
                    java: `public class Solution {\n    public boolean solve(String s) {\n        StringBuilder sb = new StringBuilder();\n        for (char c : s.toCharArray()) {\n            if (Character.isLetterOrDigit(c)) sb.append(Character.toLowerCase(c));\n        }\n        String clean = sb.toString();\n        int i = 0, j = clean.length() - 1;\n        while (i < j) {\n            if (clean.charAt(i++) != clean.charAt(j--)) return false;\n        }\n        return true;\n    }\n}`,
                    cpp: `#include <string>\n#include <cctype>\nusing namespace std;\n\nbool solve(string s) {\n    string clean = "";\n    for (char c : s) {\n        if (isalnum(c)) clean += tolower(c);\n    }\n    int i = 0, j = clean.length() - 1;\n    while (i < j) {\n        if (clean[i++] != clean[j--]) return false;\n    }\n    return true;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(n)',
                },
            },
        ],
    },
    {
        id: '16',
        title: 'Power of Two',
        category: 'Math',
        description: 'Given an integer n, return true if it is a power of two. Otherwise, return false.',
        difficulty: 'Easy',
        inputFormat: 'Integer n.',
        outputFormat: 'Boolean.',
        examples: [
            { input: '16', output: 'true' },
            { input: '3', output: 'false' },
        ],
        testCases: [
            { input: '1', expectedOutput: 'true' },
            { input: '16', expectedOutput: 'true' },
            { input: '3', expectedOutput: 'false' },
        ],
        hiddenTestCases: [
            { input: '0', expectedOutput: 'false' },
            { input: '2', expectedOutput: 'true' },
            { input: '4', expectedOutput: 'true' },
            { input: '8', expectedOutput: 'true' },
            { input: '1073741824', expectedOutput: 'true' },
        ],
        templates: {
            javascript: `function solution(n) {\n  // Write your code here\n}`,
            python: `def solution(n):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public boolean solve(int n) {\n        // Write your code here\n        return false;\n    }\n}`,
            cpp: `using namespace std;\n\nbool solve(int n) {\n    // Write your code here\n    return false;\n}`,
        },
        solutions: [
            {
                title: 'Bit Manipulation',
                approach: 'A power of two has exactly one bit set. (n > 0) && (n & (n - 1)) == 0.',
                code: {
                    javascript: `function solution(n) {\n  return n > 0 && (n & (n - 1)) === 0;\n}`,
                    python: `def solution(n):\n    return n > 0 and (n & (n - 1)) == 0`,
                    java: `public class Solution {\n    public boolean solve(int n) {\n        return n > 0 && (n & (n - 1)) == 0;\n    }\n}`,
                    cpp: `using namespace std;\n\nbool solve(int n) {\n    return n > 0 && (n & (n - 1)) == 0;\n}`,
                },
                complexity: {
                    time: 'O(1)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '17',
        title: 'Missing Number',
        category: 'Arrays',
        description: 'Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.',
        difficulty: 'Easy',
        inputFormat: 'Array nums.',
        outputFormat: 'Missing integer.',
        examples: [
            { input: '[3,0,1]', output: '2' },
        ],
        testCases: [
            { input: '[3,0,1]', expectedOutput: '2' },
            { input: '[0,1]', expectedOutput: '2' },
            { input: '[9,6,4,2,3,5,7,0,1]', expectedOutput: '8' },
        ],
        hiddenTestCases: [
            { input: '[0]', expectedOutput: '1' },
            { input: '[1]', expectedOutput: '0' },
            { input: '[0,1,2,3,4,5,6,7,9]', expectedOutput: '8' },
            { input: '[1,2]', expectedOutput: '0' },
            { input: '[0,1,2]', expectedOutput: '3' },
        ],
        templates: {
            javascript: `function solution(nums) {\n  // Write your code here\n}`,
            python: `def solution(nums):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int[] nums) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Gauss Formula',
                approach: 'Calculate the sum of the first n numbers using (n * (n + 1)) / 2 and subtract the sum of elements in the array.',
                code: {
                    javascript: `function solution(nums) {\n  const n = nums.length;\n  const expectedSum = (n * (n + 1)) / 2;\n  const actualSum = nums.reduce((a, b) => a + b, 0);\n  return expectedSum - actualSum;\n}`,
                    python: `def solution(nums):\n    n = len(nums)\n    return (n * (n + 1)) // 2 - sum(nums)`,
                    java: `public class Solution {\n    public int solve(int[] nums) {\n        int n = nums.length;\n        int expectedSum = (n * (n + 1)) / 2;\n        int actualSum = 0;\n        for (int num : nums) actualSum += num;\n        return expectedSum - actualSum;\n    }\n}`,
                    cpp: `#include <vector>\n#include <numeric>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    int n = nums.size();\n    int expectedSum = (n * (n + 1)) / 2;\n    int actualSum = accumulate(nums.begin(), nums.end(), 0);\n    return expectedSum - actualSum;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '18',
        title: 'Intersection of Two Arrays',
        category: 'Arrays',
        description: 'Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result must be unique.',
        difficulty: 'Easy',
        inputFormat: 'Two arrays.',
        outputFormat: 'Intersection array.',
        examples: [
            { input: '[1,2,2,1], [2,2]', output: '[2]' },
        ],
        testCases: [
            { input: '[1,2,2,1], [2,2]', expectedOutput: '[2]' },
            { input: '[4,9,5], [9,4,9,8,4]', expectedOutput: '[4,9]' },
        ],
        hiddenTestCases: [
            { input: '[1], [1]', expectedOutput: '[1]' },
            { input: '[1], [2]', expectedOutput: '[]' },
            { input: '[1,2,3], [3,2,1]', expectedOutput: '[1,2,3]' },
            { input: '[], [1,2,3]', expectedOutput: '[]' },
            { input: '[1,1,2,2], [2,2,3,3]', expectedOutput: '[2]' },
        ],
        templates: {
            javascript: `function solution(nums1, nums2) {\n  // Write your code here\n}`,
            python: `def solution(nums1, nums2):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public int[] solve(int[] nums1, int[] nums2) {\n        // Write your code here\n        return new int[0];\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums1, vector<int>& nums2) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Hash Set',
                approach: 'Use sets to find common elements between two arrays.',
                code: {
                    javascript: `function solution(nums1, nums2) {\n  const set1 = new Set(nums1);\n  return [...new Set(nums2.filter(n => set1.has(n)))];\n}`,
                    python: `def solution(nums1, nums2):\n    return list(set(nums1) & set(nums2))`,
                    java: `import java.util.*;\npublic class Solution {\n    public int[] solve(int[] nums1, int[] nums2) {\n        Set<Integer> set1 = new HashSet<>();\n        for (int n : nums1) set1.add(n);\n        Set<Integer> intersect = new HashSet<>();\n        for (int n : nums2) {\n            if (set1.contains(n)) intersect.add(n);\n        }\n        int[] res = new int[intersect.size()];\n        int i = 0;\n        for (int n : intersect) res[i++] = n;\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\n#include <unordered_set>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums1, vector<int>& nums2) {\n    unordered_set<int> s1(nums1.begin(), nums1.end());\n    unordered_set<int> res;\n    for (int n : nums2) {\n        if (s1.count(n)) res.insert(n);\n    }\n    return vector<int>(res.begin(), res.end());\n}`,
                },
                complexity: {
                    time: 'O(n + m)',
                    space: 'O(n + m)',
                },
            },
        ],
    },
    {
        id: '19',
        title: 'Happy Number',
        category: 'Math',
        description: 'Write an algorithm to determine if a number n is "happy". A happy number is defined by a process of replacing the number by the sum of the squares of its digits repeat until it equals 1.',
        difficulty: 'Easy',
        inputFormat: 'Integer n.',
        outputFormat: 'Boolean.',
        examples: [
            { input: '19', output: 'true' },
        ],
        testCases: [
            { input: '19', expectedOutput: 'true' },
            { input: '2', expectedOutput: 'false' },
        ],
        hiddenTestCases: [
            { input: '1', expectedOutput: 'true' },
            { input: '7', expectedOutput: 'true' },
            { input: '10', expectedOutput: 'true' },
            { input: '4', expectedOutput: 'false' },
            { input: '20', expectedOutput: 'false' },
        ],
        templates: {
            javascript: `function solution(n) {\n  // Write your code here\n}`,
            python: `def solution(n):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public boolean solve(int n) {\n        // Write your code here\n        return false;\n    }\n}`,
            cpp: `#include <unordered_set>\nusing namespace std;\n\nbool solve(int n) {\n    // Write your code here\n    return false;\n}`,
        },
        solutions: [
            {
                title: 'Hash Set for Cycle Detection',
                approach: 'Keep track of the numbers seen in the process using a hash set. If a number repeats, it means we are in a cycle and it\'s not a happy number.',
                code: {
                    javascript: `function solution(n) {\n  const seen = new Set();\n  while (n !== 1 && !seen.has(n)) {\n    seen.add(n);\n    let sum = 0;\n    while (n > 0) {\n      let digit = n % 10;\n      sum += digit * digit;\n      n = Math.floor(n / 10);\n    }\n    n = sum;\n  }\n  return n === 1;\n}`,
                    python: `def solution(n):\n    seen = set()\n    while n != 1 and n not in seen:\n        seen.add(n)\n        n = sum(int(d)**2 for d in str(n))\n    return n == 1`,
                    java: `import java.util.*;\npublic class Solution {\n    public boolean solve(int n) {\n        Set<Integer> seen = new HashSet<>();\n        while (n != 1 && !seen.contains(n)) {\n            seen.add(n);\n            int sum = 0;\n            while (n > 0) {\n                int d = n % 10;\n                sum += d * d;\n                n /= 10;\n            }\n            n = sum;\n        }\n        return n == 1;\n    }\n}`,
                    cpp: `#include <unordered_set>\nusing namespace std;\n\nbool solve(int n) {\n    unordered_set<int> seen;\n    while (n != 1 && !seen.count(n)) {\n        seen.insert(n);\n        int sum = 0;\n        while (n > 0) {\n            int d = n % 10;\n            sum += d * d;\n            n /= 10;\n        }\n        n = sum;\n    }\n    return n == 1;\n}`,
                },
                complexity: {
                    time: 'O(log n)',
                    space: 'O(log n)',
                },
            },
        ],
    },
    {
        id: '20',
        title: 'Implement Queue using Stacks',
        category: 'Design',
        description: 'Implement a first in first out (FIFO) queue using only two stacks.',
        difficulty: 'Easy',
        inputFormat: 'Operations array.',
        outputFormat: 'Results array.',
        examples: [
            { input: '["push", "push", "peek", "pop", "empty"]', output: '[null, null, 1, 1, false]' },
        ],
        testCases: [
            { input: '["push", "push", "peek", "pop", "empty"]', expectedOutput: '[null,null,1,1,false]' },
        ],
        hiddenTestCases: [
            { input: '["push", "empty"]', expectedOutput: '[null,false]' },
            { input: '["push", "push", "pop", "empty"]', expectedOutput: '[null,null,1,false]' },
            { input: '["empty"]', expectedOutput: '[true]' },
            { input: '["push", "peek"]', expectedOutput: '[null,1]' },
            { input: '["push", "push", "push", "pop", "peek"]', expectedOutput: '[null,null,null,1,1]' },
        ],
        templates: {
            javascript: `function solution(ops) {\n  // Write your code here\n}`,
            python: `def solution(ops):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public Object[] solve(String[] ops) {\n        // Write your code here\n        return new Object[0];\n    }\n}`,
            cpp: `#include <vector>\n#include <string>\nusing namespace std;\n\nvector<string> solve(vector<string> ops) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Two Stacks',
                approach: 'Use two stacks (input and output). Push elements to the input stack. For peek or pop, if the output stack is empty, transfer all elements from input to output.',
                code: {
                    javascript: `function solution(ops) {\n  const input = [], output = [], res = [];\n  for (let op of ops) {\n    if (op === "push") {\n      input.push(1); // Simplified\n      res.push(null);\n    } else if (op === "peek") {\n      if (!output.length) {\n        while (input.length) output.push(input.pop());\n      }\n      res.push(output[output.length - 1]);\n    } else if (op === "pop") {\n      if (!output.length) {\n        while (input.length) output.push(input.pop());\n      }\n      res.push(output.pop());\n    } else if (op === "empty") {\n      res.push(!input.length && !output.length);\n    }\n  }\n  return res;\n}`,
                    python: `def solution(ops):\n    input_stack, output_stack, res = [], [], []\n    for op in ops:\n        if op == "push":\n            input_stack.append(1)\n            res.append(None)\n        elif op == "peek":\n            if not output_stack:\n                while input_stack: output_stack.append(input_stack.pop())\n            res.append(output_stack[-1])\n        elif op == "pop":\n            if not output_stack:\n                while input_stack: output_stack.append(input_stack.pop())\n            res.append(output_stack.pop())\n        elif op == "empty":\n            res.append(not input_stack and not output_stack)\n    return res`,
                    java: `import java.util.*;\npublic class Solution {\n    public Object[] solve(String[] ops) {\n        Stack<Integer> input = new Stack<>();\n        Stack<Integer> output = new Stack<>();\n        List<Object> res = new ArrayList<>();\n        for (String op : ops) {\n            if (op.equals("push")) {\n                input.push(1);\n                res.add(null);\n            } else if (op.equals("peek")) {\n                if (output.isEmpty()) {\n                    while (!input.isEmpty()) output.push(input.pop());\n                }\n                res.add(output.peek());\n            } else if (op.equals("pop")) {\n                if (output.isEmpty()) {\n                    while (!input.isEmpty()) output.push(input.pop());\n                }\n                res.add(output.pop());\n            } else if (op.equals("empty")) {\n                res.add(input.isEmpty() && output.isEmpty());\n            }\n        }\n        return res.toArray();\n    }\n}`,
                    cpp: `#include <vector>\n#include <string>\n#include <stack>\nusing namespace std;\n\nvector<string> solve(vector<string> ops) {\n    stack<int> s1, s2;\n    vector<string> res;\n    for (string op : ops) {\n        if (op == "push") {\n            s1.push(1);\n            res.push_back("null");\n        } else if (op == "peek") {\n            if (s2.empty()) {\n                while (!s1.empty()) { s2.push(s1.top()); s1.pop(); }\n            }\n            res.push_back(to_string(s2.top()));\n        } else if (op == "pop") {\n            if (s2.empty()) {\n                while (!s1.empty()) { s2.push(s1.top()); s1.pop(); }\n            }\n            res.push_back(to_string(s2.top()));\n            s2.pop();\n        } else if (op == "empty") {\n            res.push_back(s1.empty() && s2.empty() ? "true" : "false");\n        }\n    }\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(1) amortized',
                    space: 'O(n)',
                },
            },
        ],
    },
    {
        id: '21',
        title: 'Search Insert Position',
        category: 'Binary Search',
        description: 'Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.',
        difficulty: 'Easy',
        inputFormat: 'Sorted array and target.',
        outputFormat: 'Index.',
        examples: [
            { input: '[1,3,5,6], 5', output: '2' },
            { input: '[1,3,5,6], 2', output: '1' },
        ],
        testCases: [
            { input: '[1,3,5,6], 5', expectedOutput: '2' },
            { input: '[1,3,5,6], 2', expectedOutput: '1' },
            { input: '[1,3,5,6], 7', expectedOutput: '4' },
        ],
        templates: {
            javascript: `function solution(nums, target) {\n  // Write your code here\n}`,
            python: `def solution(nums, target):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int[] nums, int target) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int>& nums, int target) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Binary Search',
                approach: 'Find the first element that is greater than or equal to the target. If no such element exists, the target should be inserted at the end of the array.',
                code: {
                    javascript: `function solution(nums, target) {\n  let left = 0, right = nums.length - 1;\n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) left = mid + 1;\n    else right = mid - 1;\n  }\n  return left;\n}`,
                    python: `def solution(nums, target):\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target: return mid\n        if nums[mid] < target: left = mid + 1\n        else: right = mid - 1\n    return left`,
                    java: `public class Solution {\n    public int solve(int[] nums, int target) {\n        int left = 0, right = nums.length - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return left;\n    }\n}`,
                    cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int>& nums, int target) {\n    int left = 0, right = nums.size() - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return left;\n}`,
                },
                complexity: {
                    time: 'O(log n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '22',
        title: 'Valid Perfect Square',
        category: 'Math',
        description: 'Given a positive integer num, write a function which returns True if num is a perfect square else False.',
        difficulty: 'Easy',
        inputFormat: 'Integer num.',
        outputFormat: 'Boolean.',
        examples: [
            { input: '16', output: 'true' },
            { input: '14', output: 'false' },
        ],
        testCases: [
            { input: '16', expectedOutput: 'true' },
            { input: '14', expectedOutput: 'false' },
            { input: '1', expectedOutput: 'true' },
        ],
        templates: {
            javascript: `function solution(num) {\n  // Write your code here\n}`,
            python: `def solution(num):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public boolean solve(int num) {\n        // Write your code here\n        return false;\n    }\n}`,
            cpp: `#include <cmath>\nusing namespace std;\n\nbool solve(int num) {\n    // Write your code here\n    return false;\n}`,
        },
        solutions: [
            {
                title: 'Binary Search',
                approach: 'Search for the square root of num in the range [1, num]. If mid * mid == num, return true.',
                code: {
                    javascript: `function solution(num) {\n  if (num < 1) return false;\n  let left = 1, right = num;\n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    const square = mid * mid;\n    if (square === num) return true;\n    if (square < num) left = mid + 1;\n    else right = mid - 1;\n  }\n  return false;\n}`,
                    python: `def solution(num):\n    left, right = 1, num\n    while left <= right:\n        mid = (left + right) // 2\n        square = mid * mid\n        if square == num: return True\n        if square < num: left = mid + 1\n        else: right = mid - 1\n    return False`,
                    java: `public class Solution {\n    public boolean solve(int num) {\n        if (num < 1) return false;\n        long left = 1, right = num;\n        while (left <= right) {\n            long mid = left + (right - left) / 2;\n            long square = mid * mid;\n            if (square == num) return true;\n            if (square < num) left = mid + 1;\n            else right = mid - 1;\n        }\n        return false;\n    }\n}`,
                    cpp: `using namespace std;\n\nbool solve(int num) {\n    if (num < 1) return false;\n    long left = 1, right = num;\n    while (left <= right) {\n        long mid = left + (right - left) / 2;\n        long square = mid * mid;\n        if (square == num) return true;\n        if (square < num) left = mid + 1;\n        else right = mid - 1;\n    }\n    return false;\n}`,
                },
                complexity: {
                    time: 'O(log n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '23',
        title: 'First Bad Version',
        category: 'Algorithms',
        description: 'You are a product manager and currently leading a team to develop a new product. Unfortunately, the latest version of your product fails the quality check. Implement a function to find the first bad version.',
        difficulty: 'Easy',
        inputFormat: 'n (total versions) and bad (first bad version).',
        outputFormat: 'First bad version index.',
        examples: [
            { input: '5, 4', output: '4' },
        ],
        testCases: [
            { input: '5, 4', expectedOutput: '4' },
            { input: '1, 1', expectedOutput: '1' },
        ],
        templates: {
            javascript: `function solution(n, bad) {\n  // Write your code here\n}`,
            python: `def solution(n, bad):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int n, int bad) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `using namespace std;\n\nint solve(int n, int bad) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Binary Search',
                approach: 'Use binary search to find the minimum index i such that isBadVersion(i) is true.',
                code: {
                    javascript: `function solution(n, bad) {\n  let left = 1, right = n;\n  while (left < right) {\n    const mid = Math.floor(left + (right - left) / 2);\n    if (mid >= bad) right = mid;\n    else left = mid + 1;\n  }\n  return left;\n}`,
                    python: `def solution(n, bad):\n    left, right = 1, n\n    while left < right:\n        mid = left + (right - left) // 2\n        if mid >= bad: right = mid\n        else: left = mid + 1\n    return left`,
                    java: `public class Solution {\n    public int solve(int n, int bad) {\n        int left = 1, right = n;\n        while (left < right) {\n            int mid = left + (right - left) / 2;\n            if (mid >= bad) right = mid;\n            else left = mid + 1;\n        }\n        return left;\n    }\n}`,
                    cpp: `using namespace std;\n\nint solve(int n, int bad) {\n    int left = 1, right = n;\n    while (left < right) {\n        int mid = left + (right - left) / 2;\n        if (mid >= bad) right = mid;\n        else left = mid + 1;\n    }\n    return left;\n}`,
                },
                complexity: {
                    time: 'O(log n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '24',
        title: 'Move Zeroes',
        category: 'Arrays',
        description: 'Given an integer array nums, move all 0s to the end of it while maintaining the relative order of the non-zero elements.',
        difficulty: 'Easy',
        inputFormat: 'Array nums.',
        outputFormat: 'Modified array.',
        examples: [
            { input: '[0,1,0,3,12]', output: '[1,3,12,0,0]' },
        ],
        testCases: [
            { input: '[0,1,0,3,12]', expectedOutput: '[1,3,12,0,0]' },
            { input: '[0]', expectedOutput: '[0]' },
        ],
        templates: {
            javascript: `function solution(nums) {\n  // Write your code here\n}`,
            python: `def solution(nums):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int[] solve(int[] nums) {\n        // Write your code here\n        return nums;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums) {\n    // Write your code here\n    return nums;\n}`,
        },
        solutions: [
            {
                title: 'Two Pointers',
                approach: 'Use a pointer lastNonZeroFoundAt to keep track of the position to place the next non-zero element.',
                code: {
                    javascript: `function solution(nums) {\n  let last = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (nums[i] !== 0) {\n      [nums[last], nums[i]] = [nums[i], nums[last]];\n      last++;\n    }\n  }\n  return nums;\n}`,
                    python: `def solution(nums):\n    last = 0\n    for i in range(len(nums)):\n        if nums[i] != 0:\n            nums[last], nums[i] = nums[i], nums[last]\n            last += 1\n    return nums`,
                    java: `public class Solution {\n    public int[] solve(int[] nums) {\n        int last = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (nums[i] != 0) {\n                int temp = nums[last];\n                nums[last] = nums[i];\n                nums[i] = temp;\n                last++;\n            }\n        }\n        return nums;\n    }\n}`,
                    cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums) {\n    int last = 0;\n    for (int i = 0; i < nums.size(); i++) {\n        if (nums[i] != 0) {\n            swap(nums[last++], nums[i]);\n        }\n    }\n    return nums;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '25',
        title: 'Assign Cookies',
        category: 'Greedy',
        description: 'Assume you are a parent and want to give your children some cookies. Each child has a greed factor g[i]. Each cookie has a size s[j]. If s[j] >= g[i], you can assign the cookie j to child i. Maximize the number of content children.',
        difficulty: 'Easy',
        inputFormat: 'Arrays g and s.',
        outputFormat: 'Integer.',
        examples: [
            { input: '[1,2,3], [1,1]', output: '1' },
            { input: '[1,2], [1,2,3]', output: '2' },
        ],
        testCases: [
            { input: '[1,2,3], [1,1]', expectedOutput: '1' },
            { input: '[1,2], [1,2,3]', expectedOutput: '2' },
        ],
        templates: {
            javascript: `function solution(g, s) {\n  // Write your code here\n}`,
            python: `def solution(g, s):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public int solve(int[] g, int[] s) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint solve(vector<int>& g, vector<int>& s) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Greedy with Sorting',
                approach: 'Sort both g and s. Iterate through s and assign cookies to children whose greed factor can be satisfied.',
                code: {
                    javascript: `function solution(g, s) {\n  g.sort((a, b) => a - b);\n  s.sort((a, b) => a - b);\n  let i = 0, j = 0;\n  while (i < g.length && j < s.length) {\n    if (s[j] >= g[i]) i++;\n    j++;\n  }\n  return i;\n}`,
                    python: `def solution(g, s):\n    g.sort(); s.sort()\n    i = j = 0\n    while i < len(g) and j < len(s):\n        if s[j] >= g[i]: i += 1\n        j += 1\n    return i`,
                    java: `import java.util.*;\npublic class Solution {\n    public int solve(int[] g, int[] s) {\n        Arrays.sort(g); Arrays.sort(s);\n        int i = 0, j = 0;\n        while (i < g.length && j < s.length) {\n            if (s[j] >= g[i]) i++;\n            j++;\n        }\n        return i;\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint solve(vector<int>& g, vector<int>& s) {\n    sort(g.begin(), g.end());\n    sort(s.begin(), s.end());\n    int i = 0, j = 0;\n    while (i < g.size() && j < s.size()) {\n        if (s[j] >= g[i]) i++;\n        j++;\n    }\n    return i;\n}`,
                },
                complexity: {
                    time: 'O(g log g + s log s)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '26',
        title: 'Invert Binary Tree',
        category: 'Trees',
        description: 'Given the root of a binary tree, invert the tree, and return its root.',
        difficulty: 'Easy',
        inputFormat: 'Level-order traversal array.',
        outputFormat: 'Inverted level-order traversal array.',
        examples: [
            { input: '[4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]' },
        ],
        testCases: [
            { input: '[4,2,7,1,3,6,9]', expectedOutput: '[4,7,2,9,6,3,1]' },
            { input: '[2,1,3]', expectedOutput: '[2,3,1]' },
        ],
        templates: {
            javascript: `function solution(root) {\n  // Write your code here\n}`,
            python: `def solution(root):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public Integer[] solve(Integer[] root) {\n        // Write your code here\n        return new Integer[0];\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int> root) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Recursive DFS',
                approach: 'Recursively swap the left and right children of every node in the tree.',
                code: {
                    javascript: `function solution(root) {\n  if (!root || root.length === 0 || root[0] === null) return [];\n  function invert(idx) {\n    if (idx >= root.length || root[idx] === null) return;\n    const leftIdx = 2 * idx + 1, rightIdx = 2 * idx + 2;\n    [root[leftIdx], root[rightIdx]] = [root[rightIdx], root[leftIdx]];\n    invert(leftIdx); invert(rightIdx);\n  }\n  invert(0);\n  return root;\n}`,
                    python: `def solution(root):\n    if not root: return []\n    def invert(idx):\n        if idx >= len(root) or root[idx] is None: return\n        left, right = 2 * idx + 1, 2 * idx + 2\n        if left < len(root) and right < len(root):\n            root[left], root[right] = root[right], root[left]\n        invert(left); invert(right)\n    invert(0)\n    return root`,
                    java: `public class Solution {\n    public Integer[] solve(Integer[] root) {\n        if (root == null || root.length == 0 || root[0] == null) return new Integer[0];\n        invert(root, 0);\n        return root;\n    }\n    private void invert(Integer[] root, int idx) {\n        if (idx >= root.length || root[idx] == null) return;\n        int left = 2 * idx + 1, right = 2 * idx + 2;\n        if (left < root.length && right < root.length) {\n            Integer temp = root[left];\n            root[left] = root[right];\n            root[right] = temp;\n        }\n        invert(root, left); invert(root, right);\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid invert(vector<int>& root, int idx) {\n    if (idx >= root.size() || root[idx] == -1) return;\n    int left = 2 * idx + 1, right = 2 * idx + 2;\n    if (left < root.size() && right < root.size()) swap(root[left], root[right]);\n    invert(root, left); invert(root, right);\n}\n\nvector<int> solve(vector<int> root) {\n    if (root.empty()) return {};\n    invert(root, 0);\n    return root;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(h)',
                },
            },
        ],
    },
    {
        id: '27',
        title: 'Best Time to Buy and Sell Stock',
        category: 'Dynamic Programming',
        description: 'You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.',
        difficulty: 'Easy',
        inputFormat: 'Array of prices.',
        outputFormat: 'Max profit.',
        examples: [
            { input: '[7,1,5,3,6,4]', output: '5' },
        ],
        testCases: [
            { input: '[7,1,5,3,6,4]', expectedOutput: '5' },
            { input: '[7,6,4,3,1]', expectedOutput: '0' },
        ],
        templates: {
            javascript: `function solution(prices) {\n  // Write your code here\n}`,
            python: `def solution(prices):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int[] prices) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int>& prices) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'One Pass',
                approach: 'Keep track of the minimum price encountered so far and the maximum profit that can be made by selling on the current day.',
                code: {
                    javascript: `function solution(prices) {\n  let minPrice = Infinity, maxProfit = 0;\n  for (let p of prices) {\n    minPrice = Math.min(minPrice, p);\n    maxProfit = Math.max(maxProfit, p - minPrice);\n  }\n  return maxProfit;\n}`,
                    python: `def solution(prices):\n    minPrice, maxProfit = float('inf'), 0\n    for p in prices:\n        minPrice = min(minPrice, p)\n        maxProfit = max(maxProfit, p - minPrice)\n    return maxProfit`,
                    java: `public class Solution {\n    public int solve(int[] prices) {\n        int minPrice = Integer.MAX_VALUE, maxProfit = 0;\n        for (int p : prices) {\n            if (p < minPrice) minPrice = p;\n            else if (p - minPrice > maxProfit) maxProfit = p - minPrice;\n        }\n        return maxProfit;\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint solve(vector<int>& prices) {\n    int minPrice = 1e9, maxProfit = 0;\n    for (int p : prices) {\n        minPrice = min(minPrice, p);\n        maxProfit = max(maxProfit, p - minPrice);\n    }\n    return maxProfit;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '28',
        title: 'Binary Tree Postorder Traversal',
        category: 'Trees',
        description: 'Given the root of a binary tree, return the postorder traversal of its nodes\' values.',
        difficulty: 'Easy',
        inputFormat: 'Level-order traversal array.',
        outputFormat: 'Array of postorder values.',
        examples: [
            { input: '[1,null,2,3]', output: '[3,2,1]' },
        ],
        testCases: [
            { input: '[1,null,2,3]', expectedOutput: '[3,2,1]' },
            { input: '[1,2,3,4,5]', expectedOutput: '[4,5,2,3,1]' },
        ],
        templates: {
            javascript: `function solution(root) {\n  // Write your code here\n}`,
            python: `def solution(root):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public List<Integer> solve(Integer[] root) {\n        // Write your code here\n        return new ArrayList<>();\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int> root) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Recursive DFS',
                approach: 'Postorder traversal visits the left subtree, then the right subtree, and finally the root node.',
                code: {
                    javascript: `function solution(root) {\n  const res = [];\n  function traverse(idx) {\n    if (idx >= root.length || root[idx] === null) return;\n    traverse(2 * idx + 1); traverse(2 * idx + 2);\n    res.push(root[idx]);\n  }\n  traverse(0);\n  return res;\n}`,
                    python: `def solution(root):\n    res = []\n    def traverse(idx):\n        if idx >= len(root) or root[idx] is None: return\n        traverse(2 * idx + 1); traverse(2 * idx + 2)\n        res.append(root[idx])\n    traverse(0)\n    return res`,
                    java: `import java.util.*;\npublic class Solution {\n    public List<Integer> solve(Integer[] root) {\n        List<Integer> res = new ArrayList<>();\n        traverse(root, 0, res);\n        return res;\n    }\n    private void traverse(Integer[] root, int idx, List<Integer> res) {\n        if (idx >= root.length || root[idx] == null) return;\n        traverse(root, 2 * idx + 1, res);\n        traverse(root, 2 * idx + 2, res);\n        res.add(root[idx]);\n    }\n}`,
                    cpp: `#include <vector>\nusing namespace std;\n\nvoid traverse(vector<int>& root, int idx, vector<int>& res) {\n    if (idx >= root.size() || root[idx] == -1) return;\n    traverse(root, 2 * idx + 1, res);\n    traverse(root, 2 * idx + 2, res);\n    res.push_back(root[idx]);\n}\n\nvector<int> solve(vector<int> root) {\n    vector<int> res;\n    traverse(root, 0, res);\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(h)',
                },
            },
        ],
    },
    {
        id: '29',
        title: 'Kth Largest Element in a Stream',
        category: 'Design',
        description: 'Design a class to find the kth largest element in a stream. Note that it is the kth largest element in the sorted order, not the kth distinct element.',
        difficulty: 'Easy',
        inputFormat: 'k, initial nums, and stream of new nums.',
        outputFormat: 'kth largest value after each insertion.',
        examples: [
            { input: '3, [4,5,8,2], [3,5,10,9,4]', output: '[4,5,5,8,8]' },
        ],
        testCases: [
            { input: '3, [4,5,8,2], [3,5,10,9,4]', expectedOutput: '[4,5,5,8,8]' },
        ],
        templates: {
            javascript: `function solution(k, nums, stream) {\n  // Write your code here\n}`,
            python: `def solution(k, nums, stream):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public int[] solve(int k, int[] nums, int[] stream) {\n        // Write your code here\n        return new int[0];\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(int k, vector<int> nums, vector<int> stream) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Min-Heap',
                approach: 'Maintain a min-heap of size k to store the k largest elements seen so far. The root of the heap is the kth largest element.',
                code: {
                    javascript: `function solution(k, nums, stream) {\n  nums.sort((a,b) => b-a);\n  let heap = nums.slice(0, k).reverse();\n  const res = [];\n  for (let val of stream) {\n    if (heap.length < k) {\n      heap.push(val); heap.sort((a,b) => a-b);\n    } else if (val > heap[0]) {\n      heap[0] = val; heap.sort((a,b) => a-b);\n    }\n    res.push(heap[0]);\n  }\n  return res;\n}`,
                    python: `import heapq\ndef solution(k, nums, stream):\n    heap = nums; heapq.heapify(heap)\n    while len(heap) > k: heapq.heappop(heap)\n    res = []\n    for val in stream:\n        heapq.heappush(heap, val)\n        if len(heap) > k: heapq.heappop(heap)\n        res.append(heap[0])\n    return res`,
                    java: `import java.util.*;\npublic class Solution {\n    public int[] solve(int k, int[] nums, int[] stream) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        for (int n : nums) {\n            pq.add(n);\n            if (pq.size() > k) pq.poll();\n        }\n        int[] res = new int[stream.length];\n        for (int i = 0; i < stream.length; i++) {\n            pq.add(stream[i]);\n            if (pq.size() > k) pq.poll();\n            res[i] = pq.peek();\n        }\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\n#include <queue>\nusing namespace std;\n\nvector<int> solve(int k, vector<int> nums, vector<int> stream) {\n    priority_queue<int, vector<int>, greater<int>> pq;\n    for (int n : nums) {\n        pq.push(n);\n        if (pq.size() > k) pq.pop();\n    }\n    vector<int> res;\n    for (int val : stream) {\n        pq.push(val);\n        if (pq.size() > k) pq.pop();\n        res.push_back(pq.top());\n    }\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n log k)',
                    space: 'O(k)',
                },
            },
        ],
    },
    {
        id: '30',
        title: 'Diameter of Binary Tree',
        category: 'Trees',
        description: 'Given the root of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree.',
        difficulty: 'Easy',
        inputFormat: 'Level-order traversal array.',
        outputFormat: 'Max diameter.',
        examples: [
            { input: '[1,2,3,4,5]', output: '3' },
        ],
        testCases: [
            { input: '[1,2,3,4,5]', expectedOutput: '3' },
            { input: '[1,2]', expectedOutput: '1' },
        ],
        templates: {
            javascript: `function solution(root) {\n  // Write your code here\n}`,
            python: `def solution(root):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(Integer[] root) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int> root) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Recursive DFS',
                approach: 'The diameter is the maximum sum of left and right heights of any node in the tree. Use a global variable to keep track of the maximum.',
                code: {
                    javascript: `function solution(root) {\n  let diameter = 0;\n  function height(idx) {\n    if (idx >= root.length || root[idx] === null) return 0;\n    const left = height(2 * idx + 1);\n    const right = height(2 * idx + 2);\n    diameter = Math.max(diameter, left + right);\n    return 1 + Math.max(left, right);\n  }\n  height(0);\n  return diameter;\n}`,
                    python: `def solution(root):\n    diameter = 0\n    def height(idx):\n        nonlocal diameter\n        if idx >= len(root) or root[idx] is None: return 0\n        left, right = height(2 * idx + 1), height(2 * idx + 2)\n        diameter = max(diameter, left + right)\n        return 1 + max(left, right)\n    height(0)\n    return diameter`,
                    java: `public class Solution {\n    int diameter = 0;\n    public int solve(Integer[] root) {\n        height(root, 0);\n        return diameter;\n    }\n    private int height(Integer[] root, int idx) {\n        if (idx >= root.length || root[idx] == null) return 0;\n        int left = height(root, 2 * idx + 1);\n        int right = height(root, 2 * idx + 2);\n        diameter = Math.max(diameter, left + right);\n        return 1 + Math.max(left, right);\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint diameter = 0;\nint height(vector<int>& root, int idx) {\n    if (idx >= root.size() || root[idx] == -1) return 0;\n    int left = height(root, 2 * idx + 1);\n    int right = height(root, 2 * idx + 2);\n    diameter = max(diameter, left + right);\n    return 1 + max(left, right);\n}\n\nint solve(vector<int> root) {\n    diameter = 0;\n    height(root, 0);\n    return diameter;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(h)',
                },
            },
        ],
    },
    {
        id: '31',
        title: 'Number of 1 Bits',
        category: 'Bit Manipulation',
        description: 'Write a function that takes an unsigned integer and returns the number of "1" bits it has (also known as the Hamming weight).',
        difficulty: 'Easy',
        inputFormat: 'Integer n.',
        outputFormat: 'Count of 1 bits.',
        examples: [
            { input: '11', output: '3' },
        ],
        testCases: [
            { input: '11', expectedOutput: '3' },
            { input: '128', expectedOutput: '1' },
            { input: '255', expectedOutput: '8' },
        ],
        templates: {
            javascript: `function solution(n) {\n  // Write your code here\n}`,
            python: `def solution(n):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int n) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `using namespace std;\n\nint solve(int n) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Bit Manipulation (n & (n - 1))',
                approach: 'The trick n & (n - 1) removes the rightmost set bit in each step. Perform this until n becomes 0.',
                code: {
                    javascript: `function solution(n) {\n  let count = 0;\n  while (n !== 0) {\n    n = n & (n - 1);\n    count++;\n  }\n  return count;\n}`,
                    python: `def solution(n):\n    count = 0\n    while n:\n        n &= (n - 1)\n        count += 1\n    return count`,
                    java: `public class Solution {\n    public int solve(int n) {\n        int count = 0;\n        while (n != 0) {\n            n &= (n - 1);\n            count++;\n        }\n        return count;\n    }\n}`,
                    cpp: `using namespace std;\n\nint solve(int n) {\n    int count = 0;\n    while (n != 0) {\n        n &= (n - 1);\n        count++;\n    }\n    return count;\n}`,
                },
                complexity: {
                    time: 'O(k) where k is the number of 1-bits',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '32',
        title: 'Merge Sorted Array',
        category: 'Arrays',
        description: 'You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n. Merge nums1 and nums2 into a single array sorted in non-decreasing order.',
        difficulty: 'Easy',
        inputFormat: 'nums1, m, nums2, n.',
        outputFormat: 'Merged nums1.',
        examples: [
            { input: '[1,2,3,0,0,0], 3, [2,5,6], 3', output: '[1,2,2,3,5,6]' },
        ],
        testCases: [
            { input: '[1,2,3,0,0,0], 3, [2,5,6], 3', expectedOutput: '[1,2,2,3,5,6]' },
            { input: '[1], 1, [], 0', expectedOutput: '[1]' },
        ],
        templates: {
            javascript: `function solution(nums1, m, nums2, n) {\n  // Write your code here\n}`,
            python: `def solution(nums1, m, nums2, n):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int[] solve(int[] nums1, int m, int[] nums2, int n) {\n        // Write your code here\n        return nums1;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n    // Write your code here\n    return nums1;\n}`,
        },
        solutions: [
            {
                title: 'Three Pointers (From End)',
                approach: 'Start filling nums1 from the end to avoid overwriting elements. Use three pointers for nums1, nums2, and the current fill position.',
                code: {
                    javascript: `function solution(nums1, m, nums2, n) {\n  let i = m - 1, j = n - 1, k = m + n - 1;\n  while (j >= 0) {\n    if (i >= 0 && nums1[i] > nums2[j]) nums1[k--] = nums1[i--];\n    else nums1[k--] = nums2[j--];\n  }\n  return nums1;\n}`,
                    python: `def solution(nums1, m, nums2, n):\n    i, j, k = m - 1, n - 1, m + n - 1\n    while j >= 0:\n        if i >= 0 and nums1[i] > nums2[j]:\n            nums1[k] = nums1[i]; i -= 1\n        else:\n            nums1[k] = nums2[j]; j -= 1\n        k -= 1\n    return nums1`,
                    java: `public class Solution {\n    public int[] solve(int[] nums1, int m, int[] nums2, int n) {\n        int i = m - 1, j = n - 1, k = m + n - 1;\n        while (j >= 0) {\n            if (i >= 0 && nums1[i] > nums2[j]) nums1[k--] = nums1[i--];\n            else nums1[k--] = nums2[j--];\n        }\n        return nums1;\n    }\n}`,
                    cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n    int i = m - 1, j = n - 1, k = m + n - 1;\n    while (j >= 0) {\n        if (i >= 0 && nums1[i] > nums2[j]) nums1[k--] = nums1[i--];\n        else nums1[k--] = nums2[j--];\n    }\n    return nums1;\n}`,
                },
                complexity: {
                    time: 'O(m + n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '33',
        title: 'Excel Sheet Column Number',
        category: 'Math',
        description: 'Given a string columnTitle that represents the column title as appears in an Excel sheet, return its corresponding column number.',
        difficulty: 'Easy',
        inputFormat: 'String columnTitle.',
        outputFormat: 'Integer value.',
        examples: [
            { input: '"A"', output: '1' },
            { input: '"AB"', output: '28' },
        ],
        testCases: [
            { input: '"A"', expectedOutput: '1' },
            { input: '"AB"', expectedOutput: '28' },
            { input: '"ZY"', expectedOutput: '701' },
        ],
        templates: {
            javascript: `function solution(columnTitle) {\n  // Write your code here\n}`,
            python: `def solution(columnTitle):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(String columnTitle) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <string>\nusing namespace std;\n\nint solve(string columnTitle) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Base-26 Conversion',
                approach: 'Iterate through the string and convert it as if it were a base-26 number where A=1, B=2, ..., Z=26.',
                code: {
                    javascript: `function solution(columnTitle) {\n  let res = 0;\n  for (let i = 0; i < columnTitle.length; i++) {\n    res = res * 26 + (columnTitle.charCodeAt(i) - 64);\n  }\n  return res;\n}`,
                    python: `def solution(columnTitle):\n    res = 0\n    for char in columnTitle:\n        res = res * 26 + (ord(char) - ord('A') + 1)\n    return res`,
                    java: `public class Solution {\n    public int solve(String columnTitle) {\n        int res = 0;\n        for (char c : columnTitle.toCharArray()) {\n            res = res * 26 + (c - 'A' + 1);\n        }\n        return res;\n    }\n}`,
                    cpp: `#include <string>\nusing namespace std;\n\nint solve(string columnTitle) {\n    long long res = 0;\n    for (char c : columnTitle) {\n        res = res * 26 + (c - 'A' + 1);\n    }\n    return (int)res;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '34',
        title: 'Valid Palindrome II',
        category: 'Strings',
        description: 'Given a string s, return true if the s can be palindrome after deleting at most one character from it.',
        difficulty: 'Easy',
        inputFormat: 'String s.',
        outputFormat: 'Boolean.',
        examples: [
            { input: '"aba"', output: 'true' },
            { input: '"abca"', output: 'true' },
        ],
        testCases: [
            { input: '"aba"', expectedOutput: 'true' },
            { input: '"abca"', expectedOutput: 'true' },
            { input: '"abc"', expectedOutput: 'false' },
        ],
        templates: {
            javascript: `function solution(s) {\n  // Write your code here\n}`,
            python: `def solution(s):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public boolean solve(String s) {\n        // Write your code here\n        return false;\n    }\n}`,
            cpp: `#include <string>\nusing namespace std;\n\nbool solve(string s) {\n    // Write your code here\n    return false;\n}`,
        },
        solutions: [
            {
                title: 'Two Pointers with Greedy Check',
                approach: 'Use two pointers from both ends. When characters don\'t match, try skipping either the left or the right character and check if the remainder is a palindrome.',
                code: {
                    javascript: `function solution(s) {\n  const isPalindrome = (l, r) => {\n    while (l < r) {\n      if (s[l++] !== s[r--]) return false;\n    }\n    return true;\n  };\n  let i = 0, j = s.length - 1;\n  while (i < j) {\n    if (s[i] !== s[j]) {\n      return isPalindrome(i + 1, j) || isPalindrome(i, j - 1);\n    }\n    i++; j--;\n  }\n  return true;\n}`,
                    python: `def solution(s):\n    def isPali(l, r):\n        return s[l:r+1] == s[l:r+1][::-1]\n    i, j = 0, len(s) - 1\n    while i < j:\n        if s[i] != s[j]:\n            return isPali(i + 1, j) or isPali(i, j - 1)\n        i += 1; j -= 1\n    return True`,
                    java: `public class Solution {\n    public boolean solve(String s) {\n        int i = 0, j = s.length() - 1;\n        while (i < j) {\n            if (s.charAt(i) != s.charAt(j)) {\n                return isPali(s, i + 1, j) || isPali(s, i, j - 1);\n            }\n            i++; j--;\n        }\n        return true;\n    }\n    private boolean isPali(String s, int i, int j) {\n        while (i < j) {\n            if (s.charAt(i++) != s.charAt(j--)) return false;\n        }\n        return true;\n    }\n}`,
                    cpp: `#include <string>\nusing namespace std;\n\nbool isPali(string s, int i, int j) {\n    while (i < j) {\n        if (s[i++] != s[j--]) return false;\n    }\n    return true;\n}\n\nbool solve(string s) {\n    int i = 0, j = s.length() - 1;\n    while (i < j) {\n        if (s[i] != s[j]) {\n            return isPali(s, i + 1, j) || isPali(s, i, j - 1);\n        }\n        i++; j--;\n    }\n    return true;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '35',
        title: 'Reverse Bits',
        category: 'Bit Manipulation',
        description: 'Reverse bits of a given 32 bits unsigned integer.',
        difficulty: 'Easy',
        inputFormat: 'Integer n.',
        outputFormat: 'Reversed integer.',
        examples: [
            { input: '43261596', output: '964176192' },
        ],
        testCases: [
            { input: '43261596', expectedOutput: '964176192' },
        ],
        templates: {
            javascript: `function solution(n) {\n  // Write your code here\n}`,
            python: `def solution(n):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int n) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `using namespace std;\n\nunsigned int solve(unsigned int n) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Bit Manipulation (Shift and OR)',
                approach: 'Iterate through all 32 bits. Shift the result left and OR it with the rightmost bit of n, then shift n right.',
                code: {
                    javascript: `function solution(n) {\n  let res = 0;\n  for (let i = 0; i < 32; i++) {\n    res = (res << 1) | (n & 1);\n    n >>>= 1;\n  }\n  return res >>> 0;\n}`,
                    python: `def solution(n):\n    res = 0\n    for _ in range(32):\n        res = (res << 1) | (n & 1)\n        n >>= 1\n    return res`,
                    java: `public class Solution {\n    public int solve(int n) {\n        int res = 0;\n        for (int i = 0; i < 32; i++) {\n            res = (res << 1) | (n & 1);\n            n >>>= 1;\n        }\n        return res;\n    }\n}`,
                    cpp: `using namespace std;\n\nunsigned int solve(unsigned int n) {\n    unsigned int res = 0;\n    for (int i = 0; i < 32; i++) {\n        res = (res << 1) | (n & 1);\n        n >>= 1;\n    }\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(1)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '36',
        title: 'Longest Palindrome',
        category: 'Strings',
        description: 'Given a string s which consists of lowercase or uppercase letters, return the length of the longest palindrome that can be built with those letters.',
        difficulty: 'Easy',
        inputFormat: 'String s.',
        outputFormat: 'Max length.',
        examples: [
            { input: '"abccccdd"', output: '7' },
        ],
        testCases: [
            { input: '"abccccdd"', expectedOutput: '7' },
            { input: '"a"', expectedOutput: '1' },
            { input: '"bb"', expectedOutput: '2' },
        ],
        templates: {
            javascript: `function solution(s) {\n  // Write your code here\n}`,
            python: `def solution(s):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public int solve(String s) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <string>\nusing namespace std;\n\nint solve(string s) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Frequency Counter',
                approach: 'Count the frequency of each character. For each character, add the largest even number (freq / 2 * 2) to the total. If there is any character with an odd frequency, add 1 to the total at the end.',
                code: {
                    javascript: `function solution(s) {\n  const counts = {};\n  for (let char of s) counts[char] = (counts[char] || 0) + 1;\n  let length = 0, hasOdd = false;\n  for (let char in counts) {\n    length += Math.floor(counts[char] / 2) * 2;\n    if (counts[char] % 2 === 1) hasOdd = true;\n  }\n  return hasOdd ? length + 1 : length;\n}`,
                    python: `def solution(s):\n    from collections import Counter\n    counts = Counter(s)\n    length = 0\n    for freq in counts.values():\n        length += freq // 2 * 2\n    return length + 1 if length < len(s) else length`,
                    java: `import java.util.*;\npublic class Solution {\n    public int solve(String s) {\n        int[] counts = new int[128];\n        for (char c : s.toCharArray()) counts[c]++;\n        int length = 0;\n        for (int freq : counts) length += freq / 2 * 2;\n        return length < s.length() ? length + 1 : length;\n    }\n}`,
                    cpp: `#include <string>\n#include <unordered_map>\nusing namespace std;\n\nint solve(string s) {\n    unordered_map<char, int> counts;\n    for (char c : s) counts[c]++;\n    int length = 0;\n    bool hasOdd = false;\n    for (auto const& [key, freq] : counts) {\n        length += freq / 2 * 2;\n        if (freq % 2 == 1) hasOdd = true;\n    }\n    return hasOdd ? length + 1 : length;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(k) where k is the number of distinct characters',
                },
            },
        ],
    },
    {
        id: '37',
        title: 'Base 7',
        category: 'Math',
        description: 'Given an integer num, return a string of its base 7 representation.',
        difficulty: 'Easy',
        inputFormat: 'Integer num.',
        outputFormat: 'String in base 7.',
        examples: [
            { input: '100', output: '"202"' },
            { input: '-7', output: '"-10"' },
        ],
        testCases: [
            { input: '100', expectedOutput: '"202"' },
            { input: '-7', expectedOutput: '"-10"' },
            { input: '0', expectedOutput: '"0"' },
        ],
        templates: {
            javascript: `function solution(num) {\n  // Write your code here\n}`,
            python: `def solution(num):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public String solve(int num) {\n        // Write your code here\n        return "";\n    }\n}`,
            cpp: `#include <string>\nusing namespace std;\n\nstring solve(int num) {\n    // Write your code here\n    return "";\n}`,
        },
        solutions: [
            {
                title: 'Iterative Conversion',
                approach: 'Handle the negative sign. Repeatedly divide n by 7 and collect the remainders until n becomes 0.',
                code: {
                    javascript: `function solution(num) {\n  if (num === 0) return "0";\n  let n = Math.abs(num), res = "";\n  while (n > 0) {\n    res = (n % 7) + res;\n    n = Math.floor(n / 7);\n  }\n  return num < 0 ? "-" + res : res;\n}`,
                    python: `def solution(num):\n    if num == 0: return "0"\n    n, res = abs(num), ""\n    while n:\n        res = str(n % 7) + res\n        n //= 7\n    return ("-" if num < 0 else "") + res`,
                    java: `public class Solution {\n    public String solve(int num) {\n        if (num == 0) return "0";\n        int n = Math.abs(num);\n        StringBuilder sb = new StringBuilder();\n        while (n > 0) {\n            sb.append(n % 7);\n            n /= 7;\n        }\n        if (num < 0) sb.append("-");\n        return sb.reverse().toString();\n    }\n}`,
                    cpp: `#include <string>\n#include <algorithm>\nusing namespace std;\n\nstring solve(int num) {\n    if (num == 0) return "0";\n    int n = abs(num);\n    string res = "";\n    while (n > 0) {\n        res += to_string(n % 7);\n        n /= 7;\n    }\n    if (num < 0) res += "-";\n    reverse(res.begin(), res.end());\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(log7 n)',
                    space: 'O(log7 n)',
                },
            },
        ],
    },
    {
        id: '38',
        title: 'Reverse Linked List',
        category: 'Linked List',
        description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
        difficulty: 'Easy',
        inputFormat: 'Array head.',
        outputFormat: 'Array reversed.',
        examples: [
            { input: '[1,2,3,4,5]', output: '[5,4,3,2,1]' },
        ],
        testCases: [
            { input: '[1,2,3,4,5]', expectedOutput: '[5,4,3,2,1]' },
            { input: '[1,2]', expectedOutput: '[2,1]' },
            { input: '[]', expectedOutput: '[]' },
        ],
        hiddenTestCases: [
            { input: '[1]', expectedOutput: '[1]' },
            { input: '[1,2,3]', expectedOutput: '[3,2,1]' },
        ],
        templates: {
            javascript: `function solution(head) {\n  // Write your code here\n}`,
            python: `def solution(head):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int[] solve(int[] head) {\n        // Write your code here\n        return new int[0];\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int>& head) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Iterative Approach',
                approach: 'Reverse the array representation of the linked list.',
                code: {
                    javascript: `function solution(head) {\n  return [...head].reverse();\n}`,
                    python: `def solution(head):\n    return head[::-1]`,
                    java: `public class Solution {\n    public int[] solve(int[] head) {\n        int[] res = new int[head.length];\n        for (int i = 0; i < head.length; i++) res[i] = head[head.length - 1 - i];\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvector<int> solve(vector<int>& head) {\n    reverse(head.begin(), head.end());\n    return head;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1) if in-place, O(n) for new array',
                },
            },
        ],
    },
    {
        id: '39',
        title: 'Binary Tree Paths',
        category: 'Trees',
        description: 'Given the root of a binary tree, return all root-to-leaf paths in any order.',
        difficulty: 'Easy',
        inputFormat: 'Level-order traversal array.',
        outputFormat: 'Array of strings "1->2->3".',
        examples: [
            { input: '[1,2,3,null,5]', output: '["1->2->5","1->3"]' },
        ],
        testCases: [
            { input: '[1,2,3,null,5]', expectedOutput: '["1->2->5","1->3"]' },
        ],
        templates: {
            javascript: `function solution(root) {\n  // Write your code here\n}`,
            python: `def solution(root):\n    # Write your code here\n    pass`,
            java: `import java.util.*;\npublic class Solution {\n    public List<String> solve(Integer[] root) {\n        // Write your code here\n        return new ArrayList<>();\n    }\n}`,
            cpp: `#include <vector>\n#include <string>\nusing namespace std;\n\nvector<string> solve(vector<int> root) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Recursive DFS',
                approach: 'Traverse the tree and build the path string. When a leaf node is reached, add the path to the result list.',
                code: {
                    javascript: `function solution(root) {\n  const res = [];\n  function traverse(idx, path) {\n    if (idx >= root.length || root[idx] === null) return;\n    path += root[idx];\n    const left = 2 * idx + 1, right = 2 * idx + 2;\n    if (left >= root.length || (root[left] === null && root[right] === null)) {\n      res.push(path);\n    } else {\n      traverse(left, path + "->");\n      traverse(right, path + "->");\n    }\n  }\n  traverse(0, "");\n  return res;\n}`,
                    python: `def solution(root):\n    res = []\n    def traverse(idx, path):\n        if idx >= len(root) or root[idx] is None: return\n        path += str(root[idx])\n        left, right = 2 * idx + 1, 2 * idx + 2\n        if left >= len(root) or (root[left] is None and root[right] is None):\n            res.append(path)\n        else:\n            traverse(left, path + "->")\n            traverse(right, path + "->")\n    traverse(0, "")\n    return res`,
                    java: `import java.util.*;\npublic class Solution {\n    public List<String> solve(Integer[] root) {\n        List<String> res = new ArrayList<>();\n        if (root == null || root.length == 0 || root[0] == null) return res;\n        traverse(root, 0, "", res);\n        return res;\n    }\n    private void traverse(Integer[] root, int idx, String path, List<String> res) {\n        if (idx >= root.length || root[idx] == null) return;\n        path += root[idx];\n        int left = 2 * idx + 1, right = 2 * idx + 2;\n        if (left >= root.length || (root[left] == null && root[right] == null)) {\n            res.add(path);\n        } else {\n            traverse(root, left, path + "->", res);\n            traverse(root, right, path + "->", res);\n        }\n    }\n}`,
                    cpp: `#include <vector>\n#include <string>\nusing namespace std;\n\nvoid traverse(vector<int>& root, int idx, string path, vector<string>& res) {\n    if (idx >= root.size() || root[idx] == -1) return;\n    path += to_string(root[idx]);\n    int left = 2 * idx + 1, right = 2 * idx + 2;\n    if (left >= root.size() || (root[left] == -1 && root[right] == -1)) {\n        res.push_back(path);\n    } else {\n        traverse(root, left, path + "->", res);\n        traverse(root, right, path + "->", res);\n    }\n}\n\nvector<string> solve(vector<int> root) {\n    vector<string> res;\n    traverse(root, 0, "", res);\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(n)',
                },
            },
        ],
    },
    {
        id: '40',
        title: 'Find the Difference',
        category: 'Hash Map',
        description: 'You are given two strings s and t. String t is generated by random shuffling string s and then add one more letter at a random position. Return the letter that was added to t.',
        difficulty: 'Easy',
        inputFormat: 'Two strings s and t.',
        outputFormat: 'The added character.',
        examples: [
            { input: '"abcd", "abcde"', output: '"e"' },
        ],
        testCases: [
            { input: '"abcd", "abcde"', expectedOutput: '"e"' },
            { input: '"", "y"', expectedOutput: '"y"' },
        ],
        templates: {
            javascript: `function solution(s, t) {\n  // Write your code here\n}`,
            python: `def solution(s, t):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public char solve(String s, String t) {\n        // Write your code here\n        return ' ';\n    }\n}`,
            cpp: `#include <string>\nusing namespace std;\n\nchar solve(string s, string t) {\n    // Write your code here\n    return ' ';\n}`,
        },
        solutions: [
            {
                title: 'Bit Manipulation (XOR)',
                approach: 'XOR all characters in s and t. The result will be the extra character added to t because XORing a character with itself cancels it out.',
                code: {
                    javascript: `function solution(s, t) {\n  let res = 0;\n  for (let i = 0; i < s.length; i++) res ^= s.charCodeAt(i);\n  for (let i = 0; i < t.length; i++) res ^= t.charCodeAt(i);\n  return String.fromCharCode(res);\n}`,
                    python: `def solution(s, t):\n    res = 0\n    for char in s + t:\n        res ^= ord(char)\n    return chr(res)`,
                    java: `public class Solution {\n    public char solve(String s, String t) {\n        char res = 0;\n        for (char c : s.toCharArray()) res ^= c;\n        for (char c : t.toCharArray()) res ^= c;\n        return res;\n    }\n}`,
                    cpp: `#include <string>\nusing namespace std;\n\nchar solve(string s, string t) {\n    char res = 0;\n    for (char c : s) res ^= c;\n    for (char c : t) res ^= c;\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '41',
        title: 'Trapping Rain Water',
        category: 'Two Pointers',
        description: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
        difficulty: 'Hard',
        inputFormat: 'A list of non-negative integers height.',
        outputFormat: 'Total amount of trapped water.',
        examples: [
            { input: '[0,1,0,2,1,0,1,3,2,1,2,1]', output: '6' },
        ],
        testCases: [
            { input: '[0,1,0,2,1,0,1,3,2,1,2,1]', expectedOutput: '6' },
            { input: '[4,2,0,3,2,5]', expectedOutput: '9' },
        ],
        templates: {
            javascript: `function solution(height) {\n  // Write your code here\n}`,
            python: `def solution(height):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int[] height) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int>& height) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Two Pointers',
                approach: 'Use two pointers from left and right. Keep track of leftMax and rightMax. Water trapped at each position is determined by the lower of the two max heights.',
                code: {
                    javascript: `function solution(height) {\n  let left = 0, right = height.length - 1;\n  let leftMax = 0, rightMax = 0, res = 0;\n  while (left < right) {\n    if (height[left] < height[right]) {\n      if (height[left] >= leftMax) leftMax = height[left];\n      else res += leftMax - height[left];\n      left++;\n    } else {\n      if (height[right] >= rightMax) rightMax = height[right];\n      else res += rightMax - height[right];\n      right--;\n    }\n  }\n  return res;\n}`,
                    python: `def solution(height):\n    left, right = 0, len(height) - 1\n    leftMax = rightMax = res = 0\n    while left < right:\n        if height[left] < height[right]:\n            if height[left] >= leftMax: leftMax = height[left]\n            else: res += leftMax - height[left]\n            left += 1\n        else:\n            if height[right] >= rightMax: rightMax = height[right]\n            else: res += rightMax - height[right]\n            right -= 1\n    return res`,
                    java: `public class Solution {\n    public int solve(int[] height) {\n        int left = 0, right = height.length - 1;\n        int leftMax = 0, rightMax = 0, res = 0;\n        while (left < right) {\n            if (height[left] < height[right]) {\n                if (height[left] >= leftMax) leftMax = height[left];\n                else res += leftMax - height[left];\n                left++;\n            } else {\n                if (height[right] >= rightMax) rightMax = height[right];\n                else res += rightMax - height[right];\n                right--;\n            }\n        }\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint solve(vector<int>& height) {\n    int left = 0, right = height.size() - 1;\n    int leftMax = 0, rightMax = 0, res = 0;\n    while (left < right) {\n        if (height[left] < height[right]) {\n            if (height[left] >= leftMax) leftMax = height[left];\n            else res += leftMax - height[left];\n            left++;\n        } else {\n            if (height[right] >= rightMax) rightMax = height[right];\n            else res += rightMax - height[right];\n            right--;\n        }\n    }\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '42',
        title: 'Median of Two Sorted Arrays',
        category: 'Binary Search',
        description: 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).',
        difficulty: 'Hard',
        inputFormat: 'Two sorted arrays nums1 and nums2.',
        outputFormat: 'The median value.',
        examples: [
            { input: '[1,3], [2]', output: '2.0' },
        ],
        testCases: [
            { input: '[1,3], [2]', expectedOutput: '2.0' },
            { input: '[1,2], [3,4]', expectedOutput: '2.5' },
        ],
        templates: {
            javascript: `function solution(nums1, nums2) {\n  // Write your code here\n}`,
            python: `def solution(nums1, nums2):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public double solve(int[] nums1, int[] nums2) {\n        // Write your code here\n        return 0.0;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\ndouble solve(vector<int>& nums1, vector<int>& nums2) {\n    // Write your code here\n    return 0.0;\n}`,
        },
        solutions: [
            {
                title: 'Binary Search on Partitions',
                approach: 'Partition both arrays such that the left half and right half have equal number of elements and every element in the left half is less than or equal to every element in the right half.',
                code: {
                    javascript: `function solution(nums1, nums2) {\n  if (nums1.length > nums2.length) [nums1, nums2] = [nums2, nums1];\n  let m = nums1.length, n = nums2.length;\n  let left = 0, right = m;\n  while (left <= right) {\n    let i = Math.floor((left + right) / 2);\n    let j = Math.floor((m + n + 1) / 2) - i;\n    let maxLeft1 = (i === 0) ? -Infinity : nums1[i - 1];\n    let minRight1 = (i === m) ? Infinity : nums1[i];\n    let maxLeft2 = (j === 0) ? -Infinity : nums2[j - 1];\n    let minRight2 = (j === n) ? Infinity : nums2[j];\n    if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {\n      if ((m + n) % 2 === 0) return (Math.max(maxLeft1, maxLeft2) + Math.min(minRight1, minRight2)) / 2;\n      else return Math.max(maxLeft1, maxLeft2);\n    } else if (maxLeft1 > minRight2) right = i - 1;\n    else left = i + 1;\n  }\n  return 0.0;\n}`,
                    python: `def solution(nums1, nums2):\n    if len(nums1) > len(nums2): nums1, nums2 = nums2, nums1\n    m, n = len(nums1), len(nums2)\n    left, right = 0, m\n    while left <= right:\n        i = (left + right) // 2\n        j = (m + n + 1) // 2 - i\n        maxL1 = float('-inf') if i == 0 else nums1[i-1]\n        minR1 = float('inf') if i == m else nums1[i]\n        maxL2 = float('-inf') if j == 0 else nums2[j-1]\n        minR2 = float('inf') if j == n else nums2[j]\n        if maxL1 <= minR2 and maxL2 <= minR1:\n            if (m + n) % 2 == 0: return (max(maxL1, maxL2) + min(minR1, minR2)) / 2.0\n            return float(max(maxL1, maxL2))\n        elif maxL1 > minR2: right = i - 1\n        else: left = i + 1\n    return 0.0`,
                    java: `public class Solution {\n    public double solve(int[] nums1, int[] nums2) {\n        if (nums1.length > nums2.length) return solve(nums2, nums1);\n        int m = nums1.length, n = nums2.length;\n        int left = 0, right = m;\n        while (left <= right) {\n            int i = left + (right - left) / 2;\n            int j = (m + n + 1) / 2 - i;\n            int maxL1 = (i == 0) ? Integer.MIN_VALUE : nums1[i-1];\n            int minR1 = (i == m) ? Integer.MAX_VALUE : nums1[i];\n            int maxL2 = (j == 0) ? Integer.MIN_VALUE : nums2[j-1];\n            int minR2 = (j == n) ? Integer.MAX_VALUE : nums2[j];\n            if (maxL1 <= minR2 && maxL2 <= minR1) {\n                if ((m + n) % 2 == 0) return (Math.max(maxL1, maxL2) + Math.min(minR1, minR2)) / 2.0;\n                else return (double)Math.max(maxL1, maxL2);\n            } else if (maxL1 > minR2) right = i - 1;\n            else left = i + 1;\n        }\n        return 0.0;\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\ndouble solve(vector<int>& nums1, vector<int>& nums2) {\n    if (nums1.size() > nums2.size()) return solve(nums2, nums1);\n    int m = nums1.size(), n = nums2.size();\n    int left = 0, right = m;\n    while (left <= right) {\n        int i = left + (right - left) / 2;\n        int j = (m + n + 1) / 2 - i;\n        int maxL1 = (i == 0) ? -2e9 : nums1[i-1];\n        int minR1 = (i == m) ? 2e9 : nums1[i];\n        int maxL2 = (j == 0) ? -2e9 : nums2[j-1];\n        int minR2 = (j == n) ? 2e9 : nums2[j];\n        if (maxL1 <= minR2 && maxL2 <= minR1) {\n            if ((m + n) % 2 == 0) return (max(maxL1, maxL2) + min(minR1, minR2)) / 2.0;\n            else return (double)max(maxL1, maxL2);\n        } else if (maxL1 > minR2) right = i - 1;\n        else left = i + 1;\n    }\n    return 0.0;\n}`,
                },
                complexity: {
                    time: 'O(log(min(m, n)))',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '43',
        title: 'N-Queens',
        category: 'Backtracking',
        description: 'The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return all distinct solutions to the n-queens puzzle. You may return the answer in any order.',
        difficulty: 'Hard',
        inputFormat: 'An integer n.',
        outputFormat: 'A list of distinct board configurations.',
        examples: [
            { input: '4', output: '[["..Q.","Q...","...Q",".Q.."],[".Q..","...Q","Q...","..Q."]]' },
        ],
        testCases: [
            { input: '4', expectedOutput: '[["..Q.","Q...","...Q",".Q.."],[".Q..","...Q","Q...","..Q."]]' },
            { input: '1', expectedOutput: '[["Q"]]' },
        ],
        templates: {
            javascript: `function solution(n) {\n  // Write your code here\n}`,
            python: `def solution(n):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public List<List<String>> solve(int n) {\n        // Write your code here\n        return new ArrayList<>();\n    }\n}`,
            cpp: `#include <vector>\n#include <string>\nusing namespace std;\n\nvector<vector<string>> solve(int n) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Backtracking',
                approach: 'Place queens row by row. For each row, try all columns. Use sets or boolean arrays to keep track of occupied columns and diagonals.',
                code: {
                    javascript: `function solution(n) {\n  const res = [];\n  const board = Array(n).fill().map(() => Array(n).fill('.'));\n  const cols = new Set(), diag1 = new Set(), diag2 = new Set();\n  function backtrack(row) {\n    if (row === n) {\n      res.push(board.map(r => r.join('')));\n      return;\n    }\n    for (let col = 0; col < n; col++) {\n      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;\n      board[row][col] = 'Q';\n      cols.add(col); diag1.add(row - col); diag2.add(row + col);\n      backtrack(row + 1);\n      board[row][col] = '.';\n      cols.delete(col); diag1.delete(row - col); diag2.delete(row + col);\n    }\n  }\n  backtrack(0);\n  return res;\n}`,
                    python: `def solution(n):\n    res = []\n    board = [['.'] * n for _ in range(n)]\n    cols = set(); d1 = set(); d2 = set()\n    def backtrack(r):\n        if r == n:\n            res.append(["".join(row) for row in board])\n            return\n        for c in range(n):\n            if c in cols or (r-c) in d1 or (r+c) in d2: continue\n            board[r][c] = 'Q'\n            cols.add(c); d1.add(r-c); d2.add(r+c)\n            backtrack(r + 1)\n            board[r][c] = '.'\n            cols.remove(c); d1.remove(r-c); d2.remove(r+c)\n    backtrack(0)\n    return res`,
                    java: `import java.util.*;\npublic class Solution {\n    public List<List<String>> solve(int n) {\n        List<List<String>> res = new ArrayList<>();\n        char[][] board = new char[n][n];\n        for (int i = 0; i < n; i++) Arrays.fill(board[i], '.');\n        backtrack(0, n, new boolean[n], new boolean[2*n], new boolean[2*n], board, res);\n        return res;\n    }\n    private void backtrack(int r, int n, boolean[] cols, boolean[] d1, boolean[] d2, char[][] board, List<List<String>> res) {\n        if (r == n) {\n            List<String> list = new ArrayList<>();\n            for (char[] row : board) list.add(new String(row));\n            res.add(list);\n            return;\n        }\n        for (int c = 0; c < n; c++) {\n            int id1 = r - c + n, id2 = r + c;\n            if (cols[c] || d1[id1] || d2[id2]) continue;\n            board[r][c] = 'Q';\n            cols[c] = d1[id1] = d2[id2] = true;\n            backtrack(r + 1, n, cols, d1, d2, board, res);\n            board[r][c] = '.';\n            cols[c] = d1[id1] = d2[id2] = false;\n        }\n    }\n}`,
                    cpp: `#include <vector>\n#include <string>\nusing namespace std;\n\nvoid backtrack(int r, int n, vector<bool>& cols, vector<bool>& d1, vector<bool>& d2, vector<string>& board, vector<vector<string>>& res) {\n    if (r == n) {\n        res.push_back(board);\n        return;\n    }\n    for (int c = 0; c < n; c++) {\n        if (cols[c] || d1[r - c + n] || d2[r + c]) continue;\n        board[r][c] = 'Q';\n        cols[c] = d1[r - c + n] = d2[r + c] = true;\n        backtrack(r + 1, n, cols, d1, d2, board, res);\n        board[r][c] = '.';\n        cols[c] = d1[r - c + n] = d2[r + c] = false;\n    }\n}\n\nvector<vector<string>> solve(int n) {\n    vector<vector<string>> res;\n    vector<string> board(n, string(n, '.'));\n    vector<bool> cols(n, false), d1(2 * n, false), d2(2 * n, false);\n    backtrack(0, n, cols, d1, d2, board, res);\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n!)',
                    space: 'O(n^2)',
                },
            },
        ],
    },
    {
        id: '44',
        title: 'Merge k Sorted Lists',
        category: 'Linked List',
        description: 'You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.',
        difficulty: 'Hard',
        inputFormat: 'An array of linked-lists.',
        outputFormat: 'A single merged linked-list.',
        examples: [
            { input: '[[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' },
        ],
        testCases: [
            { input: '[[1,4,5],[1,3,4],[2,6]]', expectedOutput: '[1,1,2,3,4,4,5,6]' },
            { input: '[]', expectedOutput: '[]' },
        ],
        templates: {
            javascript: `function solution(lists) {\n  // Write your code here\n}`,
            python: `def solution(lists):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public ListNode solve(ListNode[] lists) {\n        // Write your code here\n        return null;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nListNode* solve(vector<ListNode*>& lists) {\n    // Write your code here\n    return nullptr;\n}`,
        },
        solutions: [
            {
                title: 'Divide and Conquer',
                approach: 'Merge pairs of linked lists until only one merged list remains.',
                code: {
                    javascript: `function solution(lists) {\n  if (!lists.length) return [];\n  const mergeTwo = (l1, l2) => {\n    const res = [];\n    let i = 0, j = 0;\n    while (i < l1.length && j < l2.length) {\n        if (l1[i] < l2[j]) res.push(l1[i++]);\n        else res.push(l2[j++]);\n    }\n    return [...res, ...l1.slice(i), ...l2.slice(j)];\n  };\n  while (lists.length > 1) {\n    const next = [];\n    for (let i = 0; i < lists.length; i += 2) {\n      next.push(i + 1 < lists.length ? mergeTwo(lists[i], lists[i + 1]) : lists[i]);\n    }\n    lists = next;\n  }\n  return lists[0];\n}`,
                    python: `def solution(lists):\n    if not lists: return []\n    def mergeTwo(l1, l2):\n        res = []\n        i = j = 0\n        while i < len(l1) and j < len(l2):\n            if l1[i] < l2[j]: res.append(l1[i]); i += 1\n            else: res.append(l2[j]); j += 1\n        return res + l1[i:] + l2[j:]\n    while len(lists) > 1:\n        next_lists = []\n        for i in range(0, len(lists), 2):\n            next_lists.append(mergeTwo(lists[i], lists[i+1]) if i+1 < len(lists) else lists[i])\n        lists = next_lists\n    return lists[0]`,
                    java: `import java.util.*;\npublic class Solution {\n    public List<Integer> solve(List<List<Integer>> lists) {\n        if (lists == null || lists.isEmpty()) return new ArrayList<>();\n        while (lists.size() > 1) {\n            List<List<Integer>> next = new ArrayList<>();\n            for (int i = 0; i < lists.size(); i += 2) {\n                if (i + 1 < lists.size()) next.add(merge(lists.get(i), lists.get(i + 1)));\n                else next.add(lists.get(i));\n            }\n            lists = next;\n        }\n        return lists.get(0);\n    }\n    private List<Integer> merge(List<Integer> l1, List<Integer> l2) {\n        List<Integer> res = new ArrayList<>();\n        int i = 0, j = 0;\n        while (i < l1.size() && j < l2.size()) {\n            if (l1.get(i) < l2.get(j)) res.add(l1.get(i++));\n            else res.add(l2.get(j++));\n        }\n        while (i < l1.size()) res.add(l1.get(i++));\n        while (j < l2.size()) res.add(l2.get(j++));\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvector<int> merge(vector<int>& l1, vector<int>& l2) {\n    vector<int> res;\n    int i = 0, j = 0;\n    while (i < l1.size() && j < l2.size()) {\n        if (l1[i] < l2[j]) res.push_back(l1[i++]);\n        else res.push_back(l2[j++]);\n    }\n    while (i < l1.size()) res.push_back(l1[i++]);\n    while (j < l2.size()) res.push_back(l2[j++]);\n    return res;\n}\n\nvector<int> solve(vector<vector<int>>& lists) {\n    if (lists.empty()) return {};\n    while (lists.size() > 1) {\n        vector<vector<int>> next;\n        for (int i = 0; i < lists.size(); i += 2) {\n            if (i + 1 < lists.size()) next.push_back(merge(lists[i], lists[i + 1]));\n            else next.push_back(lists[i]);\n        }\n        lists = next;\n    }\n    return lists[0];\n}`,
                },
                complexity: {
                    time: 'O(N log k) where N is the total number of elements',
                    space: 'O(N)',
                },
            },
        ],
    },
    {
        id: '45',
        title: 'Sliding Window Maximum',
        category: 'Sliding Window',
        description: 'You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position. Return the max sliding window.',
        difficulty: 'Hard',
        inputFormat: 'An array nums and an integer k.',
        outputFormat: 'An array of the maximum values in each sliding window.',
        examples: [
            { input: '[1,3,-1,-3,5,3,6,7], 3', output: '[3,3,5,5,6,7]' },
        ],
        testCases: [
            { input: '[1,3,-1,-3,5,3,6,7], 3', expectedOutput: '[3,3,5,5,6,7]' },
            { input: '[1], 1', expectedOutput: '[1]' },
        ],
        templates: {
            javascript: `function solution(nums, k) {\n  // Write your code here\n}`,
            python: `def solution(nums, k):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int[] solve(int[] nums, int k) {\n        // Write your code here\n        return new int[0];\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums, int k) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Deque',
                approach: 'Use a deque to store indices of elements in the current window. Maintain the deque in decreasing order of element values.',
                code: {
                    javascript: `function solution(nums, k) {\n  const res = [];\n  const q = [];\n  for (let i = 0; i < nums.length; i++) {\n    while (q.length && nums[q[q.length - 1]] <= nums[i]) q.pop();\n    q.push(i);\n    if (q[0] === i - k) q.shift();\n    if (i >= k - 1) res.push(nums[q[0]]);\n  }\n  return res;\n}`,
                    python: `from collections import deque\ndef solution(nums, k):\n    res = []\n    q = deque()\n    for i in range(len(nums)):\n        while q and nums[q[-1]] <= nums[i]: q.pop()\n        q.append(i)\n        if q[0] == i - k: q.popleft()\n        if i >= k - 1: res.append(nums[q[0]])\n    return res`,
                    java: `import java.util.*;\npublic class Solution {\n    public int[] solve(int[] nums, int k) {\n        if (nums.length == 0) return new int[0];\n        int[] res = new int[nums.length - k + 1];\n        Deque<Integer> q = new LinkedList<>();\n        for (int i = 0; i < nums.length; i++) {\n            while (!q.isEmpty() && nums[q.peekLast()] <= nums[i]) q.pollLast();\n            q.addLast(i);\n            if (q.peekFirst() == i - k) q.pollFirst();\n            if (i >= k - 1) res[i - k + 1] = nums[q.peekFirst()];\n        }\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\n#include <deque>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums, int k) {\n    vector<int> res;\n    deque<int> q;\n    for (int i = 0; i < nums.size(); i++) {\n        while (!q.empty() && nums[q.back()] <= nums[i]) q.pop_back();\n        q.push_back(i);\n        if (q.front() == i - k) q.pop_front();\n        if (i >= k - 1) res.push_back(nums[q.front()]);\n    }\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(k)',
                },
            },
        ],
    },
    {
        id: '46',
        title: '3Sum',
        category: 'Two Pointers',
        description: 'Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.',
        difficulty: 'Medium',
        inputFormat: 'An integer array nums.',
        outputFormat: 'A list of all unique triplets.',
        examples: [
            { input: '[-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]' },
        ],
        testCases: [
            { input: '[-1,0,1,2,-1,-4]', expectedOutput: '[[-1,-1,2],[-1,0,1]]' },
            { input: '[0,1,1]', expectedOutput: '[]' },
            { input: '[0,0,0]', expectedOutput: '[[0,0,0]]' },
        ],
        templates: {
            javascript: `function solution(nums) {\n  // Write your code here\n}`,
            python: `def solution(nums):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public List<List<Integer>> solve(int[] nums) {\n        // Write your code here\n        return new ArrayList<>();\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<vector<int>> solve(vector<int>& nums) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Two Pointers',
                approach: 'Sort the array. Iterate through the array and for each element, use two pointers (left and right) to find pairs that sum to the target (0 - current element). Skip duplicates to ensure unique triplets.',
                code: {
                    javascript: `function solution(nums) {\n  nums.sort((a, b) => a - b);\n  const res = [];\n  for (let i = 0; i < nums.length - 2; i++) {\n    if (i > 0 && nums[i] === nums[i - 1]) continue;\n    let left = i + 1, right = nums.length - 1;\n    while (left < right) {\n      const sum = nums[i] + nums[left] + nums[right];\n      if (sum === 0) {\n        res.push([nums[i], nums[left], nums[right]]);\n        while (left < right && nums[left] === nums[left + 1]) left++;\n        while (left < right && nums[right] === nums[right - 1]) right--;\n        left++; right--;\n      } else if (sum < 0) left++;\n      else right--;\n    }\n  }\n  return res;\n}`,
                    python: `def solution(nums):\n    nums.sort()\n    res = []\n    for i in range(len(nums) - 2):\n        if i > 0 and nums[i] == nums[i-1]: continue\n        l, r = i + 1, len(nums) - 1\n        while l < r:\n            s = nums[i] + nums[l] + nums[r]\n            if s == 0:\n                res.append([nums[i], nums[l], nums[r]])\n                while l < r and nums[l] == nums[l+1]: l += 1\n                while l < r and nums[r] == nums[r-1]: r -= 1\n                l += 1; r -= 1\n            elif s < 0: l += 1\n            else: r -= 1\n    return res`,
                    java: `import java.util.*;\npublic class Solution {\n    public List<List<Integer>> solve(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> res = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2; i++) {\n            if (i > 0 && nums[i] == nums[i-1]) continue;\n            int l = i + 1, r = nums.length - 1;\n            while (l < r) {\n                int s = nums[i] + nums[l] + nums[r];\n                if (s == 0) {\n                    res.add(Arrays.asList(nums[i], nums[l], nums[r]));\n                    while (l < r && nums[l] == nums[l+1]) l++;\n                    while (l < r && nums[r] == nums[r-1]) r--;\n                    l++; r--;\n                } else if (s < 0) l++;\n                else r--;\n            }\n        }\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvector<vector<int>> solve(vector<int>& nums) {\n    sort(nums.begin(), nums.end());\n    vector<vector<int>> res;\n    for (int i = 0; i < (int)nums.size() - 2; i++) {\n        if (i > 0 && nums[i] == nums[i-1]) continue;\n        int l = i + 1, r = nums.size() - 1;\n        while (l < r) {\n            int s = nums[i] + nums[l] + nums[r];\n            if (s == 0) {\n                res.push_back({nums[i], nums[l], nums[r]});\n                while (l < r && nums[l] == nums[l+1]) l++;\n                while (l < r && nums[r] == nums[r-1]) r--;\n                l++; r--;\n            } else if (s < 0) l++;\n            else r--;\n        }\n    }\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n^2)',
                    space: 'O(1) excluding output space',
                },
            },
        ],
    },
    {
        id: '47',
        title: 'Longest Palindromic Substring',
        category: 'Dynamic Programming',
        description: 'Given a string s, return the longest palindromic substring in s.',
        difficulty: 'Medium',
        inputFormat: 'A string s.',
        outputFormat: 'The longest palindromic substring.',
        examples: [
            { input: '"babad"', output: '"bab"' },
        ],
        testCases: [
            { input: '"babad"', expectedOutput: '"bab"' },
            { input: '"cbbd"', expectedOutput: '"bb"' },
        ],
        templates: {
            javascript: `function solution(s) {\n  // Write your code here\n}`,
            python: `def solution(s):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public String solve(String s) {\n        // Write your code here\n        return "";\n    }\n}`,
            cpp: `#include <string>\nusing namespace std;\n\nstring solve(string s) {\n    // Write your code here\n    return "";\n}`,
        },
        solutions: [
            {
                title: 'Expand Around Center',
                approach: 'For each character in the string, consider it as the center of a potential palindrome and expand outwards to both left and right. Consider both odd and even length palindromes.',
                code: {
                    javascript: `function solution(s) {\n  if (s.length < 2) return s;\n  let start = 0, end = 0;\n  const expand = (l, r) => {\n    while (l >= 0 && r < s.length && s[l] === s[r]) {\n      l--; r++;\n    }\n    return r - l - 1;\n  };\n  for (let i = 0; i < s.length; i++) {\n    let len1 = expand(i, i);\n    let len2 = expand(i, i + 1);\n    let len = Math.max(len1, len2);\n    if (len > end - start) {\n      start = i - Math.floor((len - 1) / 2);\n      end = i + Math.floor(len / 2);\n    }\n  }\n  return s.substring(start, end + 1);\n}`,
                    python: `def solution(s):\n    if len(s) < 2: return s\n    res = ""\n    def expand(l, r):\n        while l >= 0 and r < len(s) and s[l] == s[r]:\n            l -= 1; r += 1\n        return s[l+1:r]\n    for i in range(len(s)):\n        p1 = expand(i, i)\n        p2 = expand(i, i+1)\n        if len(p1) > len(res): res = p1\n        if len(p2) > len(res): res = p2\n    return res`,
                    java: `public class Solution {\n    public String solve(String s) {\n        if (s == null || s.length() < 1) return "";\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            int len1 = expand(s, i, i);\n            int len2 = expand(s, i, i + 1);\n            int len = Math.max(len1, len2);\n            if (len > end - start) {\n                start = i - (len - 1) / 2;\n                end = i + len / 2;\n            }\n        }\n        return s.substring(start, end + 1);\n    }\n    private int expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {\n            l--; r++;\n        }\n        return r - l - 1;\n    }\n}`,
                    cpp: `#include <string>\n#include <algorithm>\nusing namespace std;\n\nint expand(string s, int l, int r) {\n    while (l >= 0 && r < s.length() && s[l] == s[r]) {\n        l--; r++;\n    }\n    return r - l - 1;\n}\n\nstring solve(string s) {\n    if (s.length() < 1) return "";\n    int start = 0, end = 0;\n    for (int i = 0; i < s.length(); i++) {\n        int len1 = expand(s, i, i);\n        int len2 = expand(s, i, i + 1);\n        int len = max(len1, len2);\n        if (len > end - start) {\n            start = i - (len - 1) / 2;\n            end = i + len / 2;\n        }\n    }\n    return s.substr(start, end - start + 1);\n}`,
                },
                complexity: {
                    time: 'O(n^2)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '48',
        title: 'Container With Most Water',
        category: 'Two Pointers',
        description: 'You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container, such that the container contains the most water.',
        difficulty: 'Medium',
        inputFormat: 'An integer array height.',
        outputFormat: 'Maximum amount of water.',
        examples: [
            { input: '[1,8,6,2,5,4,8,3,7]', output: '49' },
        ],
        testCases: [
            { input: '[1,8,6,2,5,4,8,3,7]', expectedOutput: '49' },
            { input: '[1,1]', expectedOutput: '1' },
        ],
        templates: {
            javascript: `function solution(height) {\n  // Write your code here\n}`,
            python: `def solution(height):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int[] height) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int>& height) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Two Pointers',
                approach: 'Use two pointers starting at both ends of the array. The amount of water is limited by the shorter line. Move the pointer pointing to the shorter line inwards to find a potentially taller line.',
                code: {
                    javascript: `function solution(height) {\n  let left = 0, right = height.length - 1, maxArea = 0;\n  while (left < right) {\n    let area = Math.min(height[left], height[right]) * (right - left);\n    maxArea = Math.max(maxArea, area);\n    if (height[left] < height[right]) left++;\n    else right--;\n  }\n  return maxArea;\n}`,
                    python: `def solution(height):\n    l, r, maxA = 0, len(height) - 1, 0\n    while l < r:\n        maxA = max(maxA, min(height[l], height[r]) * (r - l))\n        if height[l] < height[r]: l += 1\n        else: r -= 1\n    return maxA`,
                    java: `public class Solution {\n    public int solve(int[] height) {\n        int l = 0, r = height.length - 1, maxA = 0;\n        while (l < r) {\n            maxA = Math.max(maxA, Math.min(height[l], height[r]) * (r - l));\n            if (height[l] < height[r]) l++;\n            else r--;\n        }\n        return maxA;\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint solve(vector<int>& height) {\n    int l = 0, r = height.size() - 1, maxA = 0;\n    while (l < r) {\n        maxA = max(maxA, min(height[l], height[r]) * (r - l));\n        if (height[l] < height[r]) l++;\n        else r--;\n    }\n    return maxA;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '49',
        title: 'Rotate Image',
        category: 'Matrix',
        description: 'You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise). You have to rotate the image in-place, which means you have to modify the input 2D matrix directly.',
        difficulty: 'Medium',
        inputFormat: 'An n x n 2D matrix.',
        outputFormat: 'The rotated matrix (in-place).',
        examples: [
            { input: '[[1,2,3],[4,5,6],[7,8,9]]', output: '[[7,4,1],[8,5,2],[9,6,3]]' },
        ],
        testCases: [
            { input: '[[1,2,3],[4,5,6],[7,8,9]]', expectedOutput: '[[7,4,1],[8,5,2],[9,6,3]]' },
            { input: '[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]', expectedOutput: '[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]' },
        ],
        templates: {
            javascript: `function solution(matrix) {\n  // Write your code here\n}`,
            python: `def solution(matrix):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public void solve(int[][] matrix) {\n        // Write your code here\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvoid solve(vector<vector<int>>& matrix) {\n    // Write your code here\n}`,
        },
        solutions: [
            {
                title: 'Transpose and Reflect',
                approach: 'First transpose the matrix (swap rows and columns) and then reflect it horizontally (reverse each row).',
                code: {
                    javascript: `function solution(matrix) {\n  const n = matrix.length;\n  for (let i = 0; i < n; i++) {\n    for (let j = i; j < n; j++) {\n      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];\n    }\n  }\n  for (let i = 0; i < n; i++) matrix[i].reverse();\n  return matrix;\n}`,
                    python: `def solution(matrix):\n    n = len(matrix)\n    for i in range(n):\n        for j in range(i, n):\n            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]\n    for i in range(n):\n        matrix[i].reverse()\n    return matrix`,
                    java: `public class Solution {\n    public void solve(int[][] matrix) {\n        int n = matrix.length;\n        for (int i = 0; i < n; i++) {\n            for (int j = i; j < n; j++) {\n                int tmp = matrix[i][j];\n                matrix[i][j] = matrix[j][i];\n                matrix[j][i] = tmp;\n            }\n        }\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n / 2; j++) {\n                int tmp = matrix[i][j];\n                matrix[i][j] = matrix[i][n - 1 - j];\n                matrix[i][n - 1 - j] = tmp;\n            }\n        }\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid solve(vector<vector<int>>& matrix) {\n    int n = matrix.size();\n    for (int i = 0; i < n; i++) {\n        for (int j = i; j < n; j++) swap(matrix[i][j], matrix[j][i]);\n    }\n    for (int i = 0; i < n; i++) reverse(matrix[i].begin(), matrix[i].end());\n}`,
                },
                complexity: {
                    time: 'O(n^2)',
                    space: 'O(1)',
                },
            },
        ],
    },
    {
        id: '50',
        title: 'Group Anagrams',
        category: 'Hash Map',
        description: 'Given an array of strings strs, group the anagrams together. You can return the answer in any order.',
        difficulty: 'Medium',
        inputFormat: 'An array of strings strs.',
        outputFormat: 'A list of grouped anagrams.',
        examples: [
            { input: '["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
        ],
        testCases: [
            { input: '["eat","tea","tan","ate","nat","bat"]', expectedOutput: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
            { input: '[""]', expectedOutput: '[[""]]' },
            { input: '["a"]', expectedOutput: '[["a"]]' },
        ],
        templates: {
            javascript: `function solution(strs) {\n  // Write your code here\n}`,
            python: `def solution(strs):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public List<List<String>> solve(String[] strs) {\n        // Write your code here\n        return new ArrayList<>();\n    }\n}`,
            cpp: `#include <vector>\n#include <string>\nusing namespace std;\n\nvector<vector<string>> solve(vector<string>& strs) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Sorting as Key',
                approach: 'For each string, sort its characters to create a unique key for all anagrams. Use a hash map to group strings by their sorted keys.',
                code: {
                    javascript: `function solution(strs) {\n  const map = {};\n  for (let s of strs) {\n    const key = s.split('').sort().join('');\n    if (!map[key]) map[key] = [];\n    map[key].push(s);\n  }\n  return Object.values(map);\n}`,
                    python: `def solution(strs):\n    from collections import defaultdict\n    map = defaultdict(list)\n    for s in strs:\n        key = "".join(sorted(s))\n        map[key].append(s)\n    return list(map.values())`,
                    java: `import java.util.*;\npublic class Solution {\n    public List<List<String>> solve(String[] strs) {\n        Map<String, List<String>> map = new HashMap<>();\n        for (String s : strs) {\n            char[] chars = s.toCharArray();\n            Arrays.sort(chars);\n            String key = new String(chars);\n            if (!map.containsKey(key)) map.put(key, new ArrayList<>());\n            map.get(key).add(s);\n        }\n        return new ArrayList<>(map.values());\n    }\n}`,
                    cpp: `#include <vector>\n#include <string>\n#include <unordered_map>\n#include <algorithm>\nusing namespace std;\n\nvector<vector<string>> solve(vector<string>& strs) {\n    unordered_map<string, vector<string>> map;\n    for (string& s : strs) {\n        string key = s;\n        sort(key.begin(), key.end());\n        map[key].push_back(s);\n    }\n    vector<vector<string>> res;\n    for (auto& pair : map) res.push_back(pair.second);\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n * k log k) where k is the average length of strings',
                    space: 'O(n * k)',
                },
            },
        ],
    },
    {
        id: '51',
        title: 'Construct Binary Tree from Preorder and Inorder Traversal',
        category: 'Trees',
        description: 'Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree.',
        difficulty: 'Medium',
        inputFormat: 'Two integer arrays preorder and inorder.',
        outputFormat: 'The root of the constructed binary tree.',
        examples: [
            { input: '[3,9,20,15,7], [9,3,15,20,7]', output: '[3,9,20,null,null,15,7]' },
        ],
        testCases: [
            { input: '[3,9,20,15,7], [9,3,15,20,7]', expectedOutput: '[3,9,20,null,null,15,7]' },
            { input: '[-1], [-1]', expectedOutput: '[-1]' },
        ],
        templates: {
            javascript: `function solution(preorder, inorder) {\n  // Write your code here\n}`,
            python: `def solution(preorder, inorder):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public TreeNode solve(int[] preorder, int[] inorder) {\n        // Write your code here\n        return null;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nTreeNode* solve(vector<int>& preorder, vector<int>& inorder) {\n    // Write your code here\n    return nullptr;\n}`,
        },
        solutions: [
            {
                title: 'Recursive Reconstruction',
                approach: 'The first element in preorder is the root. Find its position in inorder to split it into left and right subtrees. Recursively build subtrees.',
                code: {
                    javascript: `function solution(preorder, inorder) {\n  const build = (pre, ino) => {\n    if (!pre.length) return null;\n    const rootVal = pre[0];\n    const mid = ino.indexOf(rootVal);\n    return [\n      rootVal,\n      ...build(pre.slice(1, mid + 1), ino.slice(0, mid)),\n      ...build(pre.slice(mid + 1), ino.slice(mid + 1))\n    ];\n  };\n  // Simplified for array representation\n  return build(preorder, inorder);\n}`,
                    python: `def solution(preorder, inorder):\n    if not preorder: return []\n    root = preorder[0]\n    mid = inorder.index(root)\n    left = solution(preorder[1:mid+1], inorder[:mid])\n    right = solution(preorder[mid+1:], inorder[mid+1:])\n    return [root] + left + right`,
                    java: `import java.util.*;\npublic class Solution {\n    public List<Integer> solve(int[] preorder, int[] inorder) {\n        List<Integer> res = new ArrayList<>();\n        build(preorder, 0, preorder.length - 1, inorder, 0, inorder.length - 1, res);\n        return res;\n    }\n    private void build(int[] pre, int ps, int pe, int[] in, int is, int ie, List<Integer> res) {\n        if (ps > pe) return;\n        res.add(pre[ps]);\n        int imid = 0;\n        for (int i = is; i <= ie; i++) if (in[i] == pre[ps]) { imid = i; break; }\n        int numLeft = imid - is;\n        build(pre, ps + 1, ps + numLeft, in, is, imid - 1, res);\n        build(pre, ps + numLeft + 1, pe, in, imid + 1, ie, res);\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nvoid build(vector<int>& pre, int ps, int pe, vector<int>& in, int is, int ie, vector<int>& res) {\n    if (ps > pe) return;\n    res.push_back(pre[ps]);\n    int imid = find(in.begin() + is, in.begin() + ie + 1, pre[ps]) - in.begin();\n    int numLeft = imid - is;\n    build(pre, ps + 1, ps + numLeft, in, is, imid - 1, res);\n    build(pre, ps + numLeft + 1, pe, in, imid + 1, ie, res);\n}\n\nvector<int> solve(vector<int>& preorder, vector<int>& inorder) {\n    vector<int> res;\n    build(preorder, 0, preorder.size() - 1, inorder, 0, inorder.size() - 1, res);\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(n)',
                },
            },
        ],
    },
    {
        id: '52',
        title: 'Binary Tree Level Order Traversal',
        category: 'Trees',
        description: 'Given the root of a binary tree, return the level order traversal of its nodes\' values. (i.e., from left to right, level by level).',
        difficulty: 'Medium',
        inputFormat: 'The root of a binary tree.',
        outputFormat: 'A list of lists representing levels.',
        examples: [
            { input: '[3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' },
        ],
        testCases: [
            { input: '[3,9,20,null,null,15,7]', expectedOutput: '[[3],[9,20],[15,7]]' },
            { input: '[1]', expectedOutput: '[[1]]' },
            { input: '[]', expectedOutput: '[]' },
        ],
        templates: {
            javascript: `function solution(root) {\n  // Write your code here\n}`,
            python: `def solution(root):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public List<List<Integer>> solve(TreeNode root) {\n        // Write your code here\n        return new ArrayList<>();\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<vector<int>> solve(TreeNode* root) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'BFS with Queue',
                approach: 'Use a queue to process the tree level by level. In each iteration, record the number of elements in the current level to separate them in the result.',
                code: {
                    javascript: `function solution(root) {\n  if (!root || !root.length) return [];\n  const res = [];\n  let level = [0];\n  while (level.length) {\n    const next = [], vals = [];\n    for (let idx of level) {\n      if (root[idx] === null) continue;\n      vals.push(root[idx]);\n      const l = 2 * idx + 1, r = 2 * idx + 2;\n      if (l < root.length && root[l] !== null) next.push(l);\n      if (r < root.length && root[r] !== null) next.push(r);\n    }\n    if (vals.length) res.push(vals);\n    level = next;\n  }\n  return res;\n}`,
                    python: `def solution(root):\n    if not root: return []\n    res, level = [], [0]\n    while level:\n        res.append([root[i] for i in level if root[i] is not None])\n        next_level = []\n        for i in level:\n            l, r = 2 * i + 1, 2 * i + 2\n            if l < len(root) and root[l] is not None: next_level.append(l)\n            if r < len(root) and root[r] is not None: next_level.append(r)\n        level = next_level\n    return [r for r in res if r]`,
                    java: `import java.util.*;\npublic class Solution {\n    public List<List<Integer>> solve(Integer[] root) {\n        List<List<Integer>> res = new ArrayList<>();\n        if (root == null || root.length == 0 || root[0] == null) return res;\n        Queue<Integer> q = new LinkedList<>();\n        q.add(0);\n        while (!q.isEmpty()) {\n            int size = q.size();\n            List<Integer> level = new ArrayList<>();\n            for (int i = 0; i < size; i++) {\n                int idx = q.poll();\n                level.add(root[idx]);\n                int l = 2 * idx + 1, r = 2 * idx + 2;\n                if (l < root.length && root[l] != null) q.add(l);\n                if (r < root.length && root[r] != null) q.add(r);\n            }\n            res.add(level);\n        }\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\n#include <queue>\nusing namespace std;\n\nvector<vector<int>> solve(vector<int> root) {\n    if (root.empty() || root[0] == -1) return {};\n    vector<vector<int>> res;\n    queue<int> q;\n    q.push(0);\n    while (!q.empty()) {\n        int size = q.size();\n        vector<int> level;\n        for (int i = 0; i < size; i++) {\n            int idx = q.front(); q.pop();\n            level.push_back(root[idx]);\n            int l = 2 * idx + 1, r = 2 * idx + 2;\n            if (l < root.size() && root[l] != -1) q.push(l);\n            if (r < root.size() && root[r] != -1) q.push(r);\n        }\n        res.push_back(level);\n    }\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(n)',
                },
            },
        ],
    },
    {
        id: '53',
        title: 'Spiral Matrix',
        category: 'Matrix',
        description: 'Given an m x n matrix, return all elements of the matrix in spiral order.',
        difficulty: 'Medium',
        inputFormat: 'An m x n matrix.',
        outputFormat: 'A list of elements in spiral order.',
        examples: [
            { input: '[[1,2,3],[4,5,6],[7,8,9]]', output: '[1,2,3,6,9,8,7,4,5]' },
        ],
        testCases: [
            { input: '[[1,2,3],[4,5,6],[7,8,9]]', expectedOutput: '[1,2,3,6,9,8,7,4,5]' },
            { input: '[[1,2,3,4],[5,6,7,8],[9,10,11,12]]', expectedOutput: '[1,2,3,4,8,12,11,10,9,5,6,7]' },
        ],
        templates: {
            javascript: `function solution(matrix) {\n  // Write your code here\n}`,
            python: `def solution(matrix):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public List<Integer> solve(int[][] matrix) {\n        // Write your code here\n        return new ArrayList<>();\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<vector<int>>& matrix) {\n    // Write your code here\n    return {};\n}`,
        },
        solutions: [
            {
                title: 'Layer by Layer Simulation',
                approach: 'Keep track of four boundaries: top, bottom, left, and right. Traverse the outer boundaries and shrink them until all elements are visited.',
                code: {
                    javascript: `function solution(matrix) {\n  const res = [];\n  if (matrix.length === 0) return res;\n  let t = 0, b = matrix.length - 1, l = 0, r = matrix[0].length - 1;\n  while (t <= b && l <= r) {\n    for (let i = l; i <= r; i++) res.push(matrix[t][i]);\n    t++;\n    for (let i = t; i <= b; i++) res.push(matrix[i][r]);\n    r--;\n    if (t <= b) {\n      for (let i = r; i >= l; i--) res.push(matrix[b][i]);\n      b--;\n    }\n    if (l <= r) {\n      for (let i = b; i >= t; i--) res.push(matrix[i][l]);\n      l++;\n    }\n  }\n  return res;\n}`,
                    python: `def solution(matrix):\n    res = []\n    if not matrix: return res\n    t, b, l, r = 0, len(matrix) - 1, 0, len(matrix[0]) - 1\n    while t <= b and l <= r:\n        for i in range(l, r + 1): res.append(matrix[t][i])\n        t += 1\n        for i in range(t, b + 1): res.append(matrix[i][r])\n        r -= 1\n        if t <= b:\n            for i in range(r, l - 1, -1): res.append(matrix[b][i])\n            b -= 1\n        if l <= r:\n            for i in range(b, t - 1, -1): res.append(matrix[i][l])\n            l += 1\n    return res`,
                    java: `import java.util.*;\npublic class Solution {\n    public List<Integer> solve(int[][] matrix) {\n        List<Integer> res = new ArrayList<>();\n        if (matrix.length == 0) return res;\n        int t = 0, b = matrix.length - 1, l = 0, r = matrix[0].length - 1;\n        while (t <= b && l <= r) {\n            for (int i = l; i <= r; i++) res.add(matrix[t][i]);\n            t++;\n            for (int i = t; i <= b; i++) res.add(matrix[i][r]);\n            r--;\n            if (t <= b) {\n                for (int i = r; i >= l; i--) res.add(matrix[b][i]);\n                b--;\n            }\n            if (l <= r) {\n                for (int i = b; i >= t; i--) res.add(matrix[i][l]);\n                l++;\n            }\n        }\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\nusing namespace std;\n\nvector<int> solve(vector<vector<int>>& matrix) {\n    if (matrix.empty()) return {};\n    vector<int> res;\n    int t = 0, b = matrix.size() - 1, l = 0, r = matrix[0].size() - 1;\n    while (t <= b && l <= r) {\n        for (int i = l; i <= r; i++) res.push_back(matrix[t][i]);\n        t++;\n        for (int i = t; i <= b; i++) res.push_back(matrix[i][r]);\n        r--;\n        if (t <= b) {\n            for (int i = r; i >= l; i--) res.push_back(matrix[b][i]);\n            b--;\n        }\n        if (l <= r) {\n            for (int i = b; i >= t; i--) res.push_back(matrix[i][l]);\n            l++;\n        }\n    }\n    return res;\n}`,
                },
                complexity: {
                    time: 'O(m * n)',
                    space: 'O(1) excluding output space',
                },
            },
        ],
    },
    {
        id: '54',
        title: 'Word Search',
        category: 'Backtracking',
        description: 'Given an m x n grid of characters board and a string word, return true if word exists in the grid.',
        difficulty: 'Medium',
        inputFormat: 'A grid board and a string word.',
        outputFormat: 'Boolean value.',
        examples: [
            { input: '[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCCED"', output: 'true' },
        ],
        testCases: [
            { input: '[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCCED"', expectedOutput: 'true' },
            { input: '[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "SEE"', expectedOutput: 'true' },
            { input: '[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCB"', expectedOutput: 'false' },
        ],
        templates: {
            javascript: `function solution(board, word) {\n  // Write your code here\n}`,
            python: `def solution(board, word):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public boolean solve(char[][] board, String word) {\n        // Write your code here\n        return false;\n    }\n}`,
            cpp: `#include <vector>\n#include <string>\nusing namespace std;\n\nbool solve(vector<vector<char>>& board, string word) {\n    // Write your code here\n    return false;\n}`,
        },
        solutions: [
            {
                title: 'Backtracking (DFS)',
                approach: 'Iterate through all cells. For each cell, perform a DFS to find the word. Mark visited cells with a temporary character and restore them after backtracking.',
                code: {
                    javascript: `function solution(board, word) {\n  const dfs = (r, c, i) => {\n    if (i === word.length) return true;\n    if (r < 0 || c < 0 || r >= board.length || c >= board[0].length || board[r][c] !== word[i]) return false;\n    const char = board[r][c];\n    board[r][c] = '#';\n    const res = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);\n    board[r][c] = char;\n    return res;\n  };\n  for (let r = 0; r < board.length; r++) {\n    for (let c = 0; c < board[0].length; c++) {\n      if (dfs(r, c, 0)) return true;\n    }\n  }\n  return false;\n}`,
                    python: `def solution(board, word):\n    def dfs(r, c, i):\n        if i == len(word): return True\n        if r < 0 or c < 0 or r >= len(board) or c >= len(board[0]) or board[r][c] != word[i]: return False\n        char, board[r][c] = board[r][c], '#'\n        res = dfs(r+1, c, i+1) or dfs(r-1, c, i+1) or dfs(r, c+1, i+1) or dfs(r, c-1, i+1)\n        board[r][c] = char\n        return res\n    for r in range(len(board)):\n        for c in range(len(board[0])):\n            if dfs(r, c, 0): return True\n    return False`,
                    java: `public class Solution {\n    public boolean solve(char[][] board, String word) {\n        for (int r = 0; r < board.length; r++) {\n            for (int c = 0; c < board[0].length; c++) {\n                if (dfs(board, word, r, c, 0)) return true;\n            }\n        }\n        return false;\n    }\n    private boolean dfs(char[][] board, String word, int r, int c, int i) {\n        if (i == word.length()) return true;\n        if (r < 0 || c < 0 || r >= board.length || c >= board[0].length || board[r][c] != word.charAt(i)) return false;\n        char temp = board[r][c];\n        board[r][c] = '#';\n        boolean res = dfs(board, word, r + 1, c, i + 1) || dfs(board, word, r - 1, c, i + 1) || \n                      dfs(board, word, r, c + 1, i + 1) || dfs(board, word, r, c - 1, i + 1);\n        board[r][c] = temp;\n        return res;\n    }\n}`,
                    cpp: `#include <vector>\n#include <string>\nusing namespace std;\n\nbool dfs(vector<vector<char>>& board, string& word, int r, int c, int i) {\n    if (i == word.length()) return true;\n    if (r < 0 || c < 0 || r >= (int)board.size() || c >= (int)board[0].size() || board[r][c] != word[i]) return false;\n    char temp = board[r][c];\n    board[r][c] = '#';\n    bool res = dfs(board, word, r + 1, c, i + 1) || dfs(board, word, r - 1, c, i + 1) || \n                dfs(board, word, r, c + 1, i + 1) || dfs(board, word, r, c - 1, i + 1);\n    board[r][c] = temp;\n    return res;\n}\n\nbool solve(vector<vector<char>>& board, string word) {\n    for (int r = 0; r < (int)board.size(); r++) {\n        for (int c = 0; c < (int)board[0].size(); c++) {\n            if (dfs(board, word, r, c, 0)) return true;\n        }\n    }\n    return false;\n}`,
                },
                complexity: {
                    time: 'O(N * 3^L) where N is the number of cells and L is the word length',
                    space: 'O(L) recursion depth',
                },
            },
        ],
    },
    {
        id: '55',
        title: 'House Robber',
        category: 'Dynamic Programming',
        description: 'You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night. Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.',
        difficulty: 'Medium',
        inputFormat: 'An integer array nums.',
        outputFormat: 'Maximum amount of money.',
        examples: [
            { input: '[1,2,3,1]', output: '4' },
        ],
        testCases: [
            { input: '[1,2,3,1]', expectedOutput: '4' },
            { input: '[2,7,9,3,1]', expectedOutput: '12' },
        ],
        templates: {
            javascript: `function solution(nums) {\n  // Write your code here\n}`,
            python: `def solution(nums):\n    # Write your code here\n    pass`,
            java: `public class Solution {\n    public int solve(int[] nums) {\n        // Write your code here\n        return 0;\n    }\n}`,
            cpp: `#include <vector>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your code here\n    return 0;\n}`,
        },
        solutions: [
            {
                title: 'Iterative DP with Space Optimization',
                approach: 'Keep track of the maximum money robbed up to the previous house and the house before that. In each step, decide whether to rob the current house (nums[i] + robBeforePrev) or skip it (robPrev).',
                code: {
                    javascript: `function solution(nums) {\n  let rob1 = 0, rob2 = 0;\n  for (let n of nums) {\n    let temp = Math.max(n + rob1, rob2);\n    rob1 = rob2;\n    rob2 = temp;\n  }\n  return rob2;\n}`,
                    python: `def solution(nums):\n    rob1 = rob2 = 0\n    for n in nums:\n        temp = max(n + rob1, rob2)\n        rob1, rob2 = rob2, temp\n    return rob2`,
                    java: `public class Solution {\n    public int solve(int[] nums) {\n        int rob1 = 0, rob2 = 0;\n        for (int n : nums) {\n            int temp = Math.max(n + rob1, rob2);\n            rob1 = rob2;\n            rob2 = temp;\n        }\n        return rob2;\n    }\n}`,
                    cpp: `#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    int rob1 = 0, rob2 = 0;\n    for (int n : nums) {\n        int temp = max(n + rob1, rob2);\n        rob1 = rob2;\n        rob2 = temp;\n    }\n    return rob2;\n}`,
                },
                complexity: {
                    time: 'O(n)',
                    space: 'O(1)',
                },
            },
        ],
    },
];
