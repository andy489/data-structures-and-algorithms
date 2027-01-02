// https://leetcode.com/problems/substring-with-largest-variance/

// Solution: Kadane for Every Ordered Pair of Letters — O(26² · n) time, O(1) space
public class Solution {
    public int LargestVariance(string s) {
        int[] countByLetter = new int[26];
        for (int i = 0; i < s.Length; i++) {
            countByLetter[s[i] - 'a']++;
        }
        int best = 0;
        for (int a = 0; a < 26; a++) {
            for (int b = 0; b < 26; b++) {
                if (a == b || countByLetter[a] == 0 || countByLetter[b] == 0) {
                    continue;
                }
                int major = 0;
                int minor = 0;
                int remainingB = countByLetter[b];
                for (int i = 0; i < s.Length; i++) {
                    int ch = s[i] - 'a';
                    if (ch == a) {
                        major++;
                    } else if (ch == b) {
                        minor++;
                        remainingB--;
                    }
                    if (minor > 0) {
                        best = Math.Max(best, major - minor);
                    }
                    if (minor > major && remainingB > 0) {
                        major = 0;
                        minor = 0;
                    }
                }
            }
        }
        return best;
    }
}
