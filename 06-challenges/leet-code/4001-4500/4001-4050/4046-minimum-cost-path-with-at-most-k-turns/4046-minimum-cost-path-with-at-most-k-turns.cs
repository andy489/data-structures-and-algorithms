// https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/

// Solution: Layered DP by Number of Turns — O(k·m·n) time, O(m·n) space
public class Solution {
    public int MinCost(int[][] grid, int k) {
        int m = grid.Length;
        int n = grid[0].Length;
        int INF = int.MaxValue / 2;
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        // dp[d][r][c]: min cost of a path ending at (r, c) whose last move has direction d, using at most t turns
        int[][][] prev = new int[4][][];
        int[][][] cur = new int[4][][];
        for (int d = 0; d < 4; d++) {
            prev[d] = new int[m][];
            cur[d] = new int[m][];
            for (int r = 0; r < m; r++) {
                prev[d][r] = new int[n];
                cur[d][r] = new int[n];
            }
        }
        for (int t = 0; t <= k; t++) {
            for (int d = 0; d < 4; d++) {
                // scan so that the cell behind (r, c) in direction d is processed before (r, c)
                for (int ri = 0; ri < m; ri++) {
                    int r = dr[d] < 0 ? m - 1 - ri : ri;
                    for (int ci = 0; ci < n; ci++) {
                        int c = dc[d] < 0 ? n - 1 - ci : ci;
                        int best = INF;
                        if (r == 0 && c == 0) {
                            best = 0; // the path starts here, the first move is free
                        }
                        int pr = r - dr[d]; // the cell we came from
                        int pc = c - dc[d];
                        if (pr >= 0 && pr < m && pc >= 0 && pc < n) {
                            best = Math.Min(best, cur[d][pr][pc]); // keep going straight
                            if (t > 0) {
                                for (int e = 0; e < 4; e++) {
                                    if (e != d) {
                                        best = Math.Min(best, prev[e][pr][pc]); // turn while leaving (pr, pc), one more turn used
                                    }
                                }
                            }
                        }
                        cur[d][r][c] = best >= INF ? INF : best + grid[r][c];
                    }
                }
            }
            int[][][] tmp = prev;
            prev = cur;
            cur = tmp;
        }
        int answer = INF;
        for (int d = 0; d < 4; d++) {
            answer = Math.Min(answer, prev[d][m - 1][n - 1]);
        }
        return answer >= INF ? -1 : answer;
    }
}
