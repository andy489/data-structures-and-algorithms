// https://leetcode.com/problems/maximum-score-with-switching-and-decay-penalties-i/

// Solution: DP over (state, current run length) — O(n^2) time, O(n) space
public class Solution {
    public long MaxScore(int[][] events, int[][] transitionCost, int[] decay) {
        int n = events.Length;
        long NEG = long.MinValue / 4;
        // dp[s][k] = best score so far, currently in state s, having stayed in s for exactly k steps (k >= 1)
        long[][] dp = new long[3][];
        for (int s = 0; s < 3; s++) {
            dp[s] = new long[n + 2];
            Array.Fill(dp[s], NEG);
            dp[s][1] = events[0][s];
        }
        for (int i = 1; i < n; i++) {
            long[] bestEndingIn = new long[3]; // best over all run lengths
            for (int s = 0; s < 3; s++) {
                bestEndingIn[s] = NEG;
                for (int k = 1; k <= i; k++) {
                    bestEndingIn[s] = Math.Max(bestEndingIn[s], dp[s][k]);
                }
            }
            long[][] next = new long[3][];
            for (int s = 0; s < 3; s++) {
                next[s] = new long[n + 2];
                Array.Fill(next[s], NEG);
            }
            for (int s = 0; s < 3; s++) {
                // stay: run length k -> k + 1, pay decay[s] * k
                for (int k = 1; k <= i; k++) {
                    if (dp[s][k] > NEG) {
                        next[s][k + 1] = dp[s][k] - (long)decay[s] * k + events[i][s];
                    }
                }
                // switch from another state p: run length resets to 1
                for (int p = 0; p < 3; p++) {
                    if (p != s && bestEndingIn[p] > NEG) {
                        next[s][1] = Math.Max(next[s][1], bestEndingIn[p] - transitionCost[p][s] + events[i][s]);
                    }
                }
            }
            dp = next;
        }
        long ans = NEG;
        for (int s = 0; s < 3; s++) {
            for (int k = 1; k <= n; k++) {
                ans = Math.Max(ans, dp[s][k]);
            }
        }
        return ans;
    }
}
