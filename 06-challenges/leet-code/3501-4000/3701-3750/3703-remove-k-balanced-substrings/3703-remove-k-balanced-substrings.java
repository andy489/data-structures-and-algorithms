// https://leetcode.com/problems/remove-k-balanced-substrings/

// Solution: Stack of Runs — O(n) time, O(n) space
class Solution {
    public String removeSubstring(String s, int k) {
        int n = s.length();
        char[] runChar = new char[n];
        int[] runCount = new int[n];
        int top = 0; // number of runs currently on the stack
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            if (top > 0 && runChar[top - 1] == c) {
                runCount[top - 1]++;
            } else {
                runChar[top] = c;
                runCount[top] = 1;
                top++;
            }
            if (c == ')' && runCount[top - 1] == k && top >= 2 && runChar[top - 2] == '(' && runCount[top - 2] >= k) {
                runCount[top - 2] -= k;
                top--; // pop the run of ')'
                if (runCount[top - 1] == 0) {
                    top--; // the run of '(' is used up as well
                }
            }
        }
        StringBuilder result = new StringBuilder();
        for (int r = 0; r < top; r++) {
            for (int j = 0; j < runCount[r]; j++) {
                result.append(runChar[r]);
            }
        }
        return result.toString();
    }
}
