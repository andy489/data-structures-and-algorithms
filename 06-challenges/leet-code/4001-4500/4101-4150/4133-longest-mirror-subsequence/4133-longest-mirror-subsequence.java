// https://leetcode.com/problems/longest-mirror-subsequence/

// Solution: Three-Phase DP over (Count, Sum) — O(n^3 * V) time, O(n^2 * V) space
class Solution {
    public int longestMirrorSubsequence(int[] nums) {
        int n = nums.length;
        int half = n / 2;
        int off = 40 * half; // |sum| never exceeds 2 * 20 * half
        int w = 2 * off + 1;
        // A: first half in progress (length = c), B: middle taken (length = c + 1),
        // C: second half in progress (c elements left to match, value = final length)
        int[][] a = new int[half + 1][w];
        int[][] b = new int[half + 1][w];
        int[][] c2 = new int[half + 1][w];
        for (int c = 0; c <= half; c++) {
            Arrays.fill(a[c], -1);
            Arrays.fill(b[c], -1);
            Arrays.fill(c2[c], -1);
        }
        a[0][off] = 0;
        for (int x : nums) {
            int[][] na = new int[half + 1][];
            int[][] nb = new int[half + 1][];
            int[][] nc = new int[half + 1][];
            for (int c = 0; c <= half; c++) {
                na[c] = a[c].clone();
                nb[c] = b[c].clone();
                nc[c] = c2[c].clone();
            }
            for (int c = 0; c <= half; c++) {
                for (int s = 0; s < w; s++) {
                    if (a[c][s] >= 0) {
                        if (c < half) {
                            na[c + 1][s + x] = Math.max(na[c + 1][s + x], c + 1);
                        }
                        nb[c][s] = Math.max(nb[c][s], c + 1);
                        if (c > 0) {
                            nc[c - 1][s - x] = Math.max(nc[c - 1][s - x], 2 * c);
                        }
                    }
                    if (b[c][s] >= 0 && c > 0) {
                        nc[c - 1][s - x] = Math.max(nc[c - 1][s - x], 2 * c + 1);
                    }
                    if (c2[c][s] >= 0 && c > 0) {
                        nc[c - 1][s - x] = Math.max(nc[c - 1][s - x], c2[c][s]);
                    }
                }
            }
            a = na;
            b = nb;
            c2 = nc;
        }
        return Math.max(1, Math.max(b[0][off], c2[0][off]));
    }
}
