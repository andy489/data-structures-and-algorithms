// https://leetcode.com/problems/subsequence-after-one-replacement/

// Solution: Greedy Prefix and Suffix Matching — O(n + m) time, O(n) space
class Solution {
    public boolean canMakeSubsequence(String s, String t) {
        int n = s.length();
        int m = t.length();

        // pre[i]: shortest prefix length of t containing s[0..i) as a subsequence (MAX_VALUE if impossible)
        int[] pre = new int[n + 1];
        int j = 0;
        for (int i = 0; i < n; i++) {
            while (j < m && t.charAt(j) != s.charAt(i)) {
                j++;
            }
            if (j == m) {
                for (int k = i + 1; k <= n; k++) {
                    pre[k] = Integer.MAX_VALUE;
                }
                break;
            }
            j++;
            pre[i + 1] = j;
        }

        // suf[i]: largest start in t such that s[i..) is a subsequence of t[start..) (-1 if impossible)
        int[] suf = new int[n + 1];
        suf[n] = m;
        int p = m;
        for (int i = n - 1; i >= 0; i--) {
            while (p > 0 && t.charAt(p - 1) != s.charAt(i)) {
                p--;
            }
            if (p == 0) {
                for (int k = i; k >= 0; k--) {
                    suf[k] = -1;
                }
                break;
            }
            p--;
            suf[i] = p;
        }

        for (int i = 0; i < n; i++) {
            if (pre[i] < suf[i + 1]) {
                return true;
            }
        }
        return false;
    }
}
