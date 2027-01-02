// https://leetcode.com/problems/repeated-string-match-ii/

// Solution: Fine–Wilf Bounded Check — O(|a| · (|a| + |b|)) time, O(1) space
public class Solution {
    public bool RepeatedStringMatch(string a, string b, int x, int y) {
        int la = a.Length;
        int lb = b.Length;
        long total = (long) la * x; // length of a * x
        long len = (long) lb * y;   // length of b * y
        if (len > total) {
            return false;
        }
        // Two sequences with periods la and lb that agree on la + lb characters agree forever,
        // so comparing at most la + lb characters is enough.
        int k = (int) Math.Min(len, (long) la + lb);
        for (int offset = 0; offset < la; offset++) {
            if (offset + len > total) {
                continue;
            }
            bool ok = true;
            for (int i = 0; i < k; i++) {
                if (a[(offset + i) % la] != b[i % lb]) {
                    ok = false;
                    break;
                }
            }
            if (ok) {
                return true;
            }
        }
        return false;
    }
}
