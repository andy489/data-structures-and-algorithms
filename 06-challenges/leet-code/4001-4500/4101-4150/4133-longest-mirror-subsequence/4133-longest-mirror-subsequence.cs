// https://leetcode.com/problems/longest-mirror-subsequence/

// Solution: Three-Phase DP over (Count, Sum) — O(n^3 * V) time, O(n^2 * V) space
public class Solution {
    public int LongestMirrorSubsequence(int[] nums) {
        int n = nums.Length;
        int half = n / 2;
        int off = 40 * half; // |sum| never exceeds 2 * 20 * half
        int w = 2 * off + 1;
        // A: first half in progress (length = c), B: middle taken (length = c + 1),
        // C: second half in progress (c elements left to match, value = final length)
        int[][] a = new int[half + 1][];
        int[][] b = new int[half + 1][];
        int[][] cc = new int[half + 1][];
        for (int c = 0; c <= half; c++) {
            a[c] = new int[w];
            b[c] = new int[w];
            cc[c] = new int[w];
            Array.Fill(a[c], -1);
            Array.Fill(b[c], -1);
            Array.Fill(cc[c], -1);
        }
        a[0][off] = 0;
        foreach (int x in nums) {
            int[][] na = new int[half + 1][];
            int[][] nb = new int[half + 1][];
            int[][] nc = new int[half + 1][];
            for (int c = 0; c <= half; c++) {
                na[c] = (int[]) a[c].Clone();
                nb[c] = (int[]) b[c].Clone();
                nc[c] = (int[]) cc[c].Clone();
            }
            for (int c = 0; c <= half; c++) {
                for (int s = 0; s < w; s++) {
                    if (a[c][s] >= 0) {
                        if (c < half) {
                            na[c + 1][s + x] = Math.Max(na[c + 1][s + x], c + 1);
                        }
                        nb[c][s] = Math.Max(nb[c][s], c + 1);
                        if (c > 0) {
                            nc[c - 1][s - x] = Math.Max(nc[c - 1][s - x], 2 * c);
                        }
                    }
                    if (b[c][s] >= 0 && c > 0) {
                        nc[c - 1][s - x] = Math.Max(nc[c - 1][s - x], 2 * c + 1);
                    }
                    if (cc[c][s] >= 0 && c > 0) {
                        nc[c - 1][s - x] = Math.Max(nc[c - 1][s - x], cc[c][s]);
                    }
                }
            }
            a = na;
            b = nb;
            cc = nc;
        }
        return Math.Max(1, Math.Max(b[0][off], cc[0][off]));
    }
}
