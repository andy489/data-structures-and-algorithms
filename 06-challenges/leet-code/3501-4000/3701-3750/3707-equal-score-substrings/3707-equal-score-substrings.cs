// https://leetcode.com/problems/equal-score-substrings/

// Solution: Prefix Sum — O(n) time, O(1) space
public class Solution {
    public bool ScoreBalance(string s) {
        int n = s.Length;
        int total = 0;
        for (int i = 0; i < n; i++) {
            total += s[i] - 'a' + 1;
        }
        if (total % 2 != 0) {
            return false;
        }
        int half = total / 2;
        int prefix = 0;
        for (int i = 0; i < n - 1; i++) { // the right part must stay non-empty
            prefix += s[i] - 'a' + 1;
            if (prefix == half) {
                return true;
            }
        }
        return false;
    }
}
