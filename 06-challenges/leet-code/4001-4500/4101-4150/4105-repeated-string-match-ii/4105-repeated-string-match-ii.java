// https://leetcode.com/problems/repeated-string-match-ii/

// Solution: Fine–Wilf Bounded Check — O(|a| · (|a| + |b|)) time, O(1) space
class Solution {
    public boolean repeatedStringMatch(String a, String b, int x, int y) {
        int la = a.length();
        int lb = b.length();
        long total = (long) la * x; // length of a * x
        long len = (long) lb * y;   // length of b * y
        if (len > total) {
            return false;
        }
        // Two sequences with periods la and lb that agree on la + lb characters agree forever,
        // so comparing at most la + lb characters is enough.
        int k = (int) Math.min(len, (long) la + lb);
        for (int offset = 0; offset < la; offset++) {
            if (offset + len > total) {
                continue;
            }
            boolean ok = true;
            for (int i = 0; i < k; i++) {
                if (a.charAt((offset + i) % la) != b.charAt(i % lb)) {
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
