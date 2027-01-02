// https://leetcode.com/problems/equal-score-substrings/

// Solution: Prefix Sum — O(n) time, O(1) space
class Solution {
    public boolean scoreBalance(String s) {
        int n = s.length();
        int total = 0;
        for (int i = 0; i < n; i++) {
            total += s.charAt(i) - 'a' + 1;
        }
        if (total % 2 != 0) {
            return false;
        }
        int half = total / 2;
        int prefix = 0;
        for (int i = 0; i < n - 1; i++) { // the right part must stay non-empty
            prefix += s.charAt(i) - 'a' + 1;
            if (prefix == half) {
                return true;
            }
        }
        return false;
    }
}
