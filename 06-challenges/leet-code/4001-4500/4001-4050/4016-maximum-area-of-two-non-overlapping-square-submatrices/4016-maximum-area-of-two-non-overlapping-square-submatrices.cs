// https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/

// Solution: Largest-Square DP + Binary Search on Side — O(m * n * log(min(m, n))) time, O(m * n) space
public class Solution {
    public int MaxArea(int[][] mat) {
        int m = mat.Length;
        int n = mat[0].Length;
        int[][] side = new int[m + 1][]; // side[r][c] = largest all-ones square with top-left (r, c)
        for (int r = 0; r <= m; r++) {
            side[r] = new int[n + 1];
        }
        for (int r = m - 1; r >= 0; r--) {
            for (int c = n - 1; c >= 0; c--) {
                if (mat[r][c] == 1) {
                    side[r][c] = 1 + Math.Min(side[r + 1][c], Math.Min(side[r][c + 1], side[r + 1][c + 1]));
                }
            }
        }
        int lo = 0;
        int hi = Math.Min(m, n);
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (CanPlaceTwo(side, m, n, mid)) {
                lo = mid;
            } else {
                hi = mid - 1;
            }
        }
        return lo * lo;
    }

    // Two k x k squares are disjoint iff their top-left corners differ by >= k in a row or a column,
    // so it is enough to compare the extreme valid corners.
    private bool CanPlaceTwo(int[][] side, int m, int n, int k) {
        int minR = m;
        int maxR = -1;
        int minC = n;
        int maxC = -1;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (side[r][c] >= k) {
                    minR = Math.Min(minR, r);
                    maxR = Math.Max(maxR, r);
                    minC = Math.Min(minC, c);
                    maxC = Math.Max(maxC, c);
                }
            }
        }
        return maxR - minR >= k || maxC - minC >= k;
    }
}
