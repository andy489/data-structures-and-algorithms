// https://leetcode.com/problems/longest-balanced-substring-i/

// Solution: Fix the Start, Extend the End — O(n^2) time, O(1) space
public class Solution {
    public int LongestBalanced(string s) {
        int n = s.Length;
        int best = 0;
        for (int i = 0; i < n; i++) {
            int[] countByChar = new int[26];
            int distinct = 0;
            int maxFreq = 0;
            for (int j = i; j < n; j++) {
                int idx = s[j] - 'a';
                if (countByChar[idx] == 0) {
                    distinct++;
                }
                countByChar[idx]++;
                if (countByChar[idx] > maxFreq) {
                    maxFreq = countByChar[idx];
                }
                // sum of counts == length <= maxFreq * distinct, equality iff all counts are equal
                if (maxFreq * distinct == j - i + 1) {
                    best = Math.Max(best, j - i + 1);
                }
            }
        }
        return best;
    }
}
