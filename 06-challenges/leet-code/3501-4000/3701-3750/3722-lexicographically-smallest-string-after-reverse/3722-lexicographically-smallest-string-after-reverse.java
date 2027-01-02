// https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/

// Solution: Try Every Reversal — O(n^2) time, O(n) space
class Solution {
    public String lexSmallest(String s) {
        int n = s.length();
        String best = s;
        for (int k = 1; k <= n; k++) {
            String prefixRev = new StringBuilder(s.substring(0, k)).reverse().toString() + s.substring(k);
            if (prefixRev.compareTo(best) < 0) {
                best = prefixRev;
            }
            String suffixRev = s.substring(0, n - k) + new StringBuilder(s.substring(n - k)).reverse().toString();
            if (suffixRev.compareTo(best) < 0) {
                best = suffixRev;
            }
        }
        return best;
    }
}
