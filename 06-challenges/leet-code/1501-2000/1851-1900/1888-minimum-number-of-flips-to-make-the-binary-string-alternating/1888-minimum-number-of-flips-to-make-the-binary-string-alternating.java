// https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/

// Solution: Sliding Window on Doubled String — O(n) time, O(n) space
class Solution {
    public int minFlips(String s) {
        int n = s.length();
        String doubled = s + s;

        // cost0[i] = flips needed so that doubled[i] matches target "010101..."
        // cost1[i] = flips needed so that doubled[i] matches target "101010..."
        int[] cost0 = new int[2 * n];
        int[] cost1 = new int[2 * n];
        for (int i = 0; i < 2 * n; i++) {
            char c = doubled.charAt(i);
            cost0[i] = (c != (char) ('0' + i % 2)) ? 1 : 0;      // target: 0,1,0,1,...
            cost1[i] = (c != (char) ('0' + (i + 1) % 2)) ? 1 : 0; // target: 1,0,1,0,...
        }

        // sliding window of size n; count total flips for each target
        int window0 = 0, window1 = 0;
        for (int i = 0; i < n; i++) {
            window0 += cost0[i];
            window1 += cost1[i];
        }

        int result = Math.min(window0, window1);
        for (int i = n; i < 2 * n; i++) {
            window0 += cost0[i] - cost0[i - n];
            window1 += cost1[i] - cost1[i - n];
            result = Math.min(result, Math.min(window0, window1));
        }

        return result;
    }
}
