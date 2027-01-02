// https://leetcode.com/problems/maximum-path-score-in-a-grid/

// Solution: DP over Cells and Cost — O(m * n * min(k, m + n)) time, O(n * min(k, m + n)) space
public class Solution {
    public int MaxPathScore(int[][] grid, int k) {
        int m = grid.Length;
        int n = grid[0].Length;
        int maxCost = Math.Min(k, m + n - 2); // a path has at most m + n - 1 cells, the first is free
        // dp[j][c] = best score at the current row's column j with total cost exactly c, -1 if unreachable
        int[][] dp = new int[n][];
        for (int j = 0; j < n; j++) {
            dp[j] = new int[maxCost + 1];
            Array.Fill(dp[j], -1);
        }
        dp[0][0] = 0;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (i == 0 && j == 0) {
                    continue;
                }
                int score = grid[i][j];
                int cost = score == 0 ? 0 : 1;
                for (int c = maxCost; c >= 0; c--) {
                    if (c < cost) {
                        dp[j][c] = -1;
                        continue;
                    }
                    int best = dp[j][c - cost]; // from above (previous row value, not yet overwritten)
                    if (j > 0) {
                        best = Math.Max(best, dp[j - 1][c - cost]); // from the left (already updated)
                    }
                    dp[j][c] = best < 0 ? -1 : best + score;
                }
            }
        }
        int ans = -1;
        for (int c = 0; c <= maxCost; c++) {
            ans = Math.Max(ans, dp[n - 1][c]);
        }
        return ans;
    }
}
