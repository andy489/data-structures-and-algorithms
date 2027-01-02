// https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/

// Solution: Unbounded Knapsack over Triangular Numbers — O(n·√n) time, O(n) space
public class Solution {
    public int MinDays(int n) {
        int INF = int.MaxValue / 2;
        // dp[s]: min days to score exactly s when every streak of length k costs k + 1 days (k earning days + 1 skip)
        int[] dp = new int[n + 1];
        Array.Fill(dp, INF);
        dp[0] = 0;
        for (int s = 1; s <= n; s++) {
            for (int k = 1; k * (k + 1) / 2 <= s; k++) {
                dp[s] = Math.Min(dp[s], dp[s - k * (k + 1) / 2] + k + 1);
            }
        }
        return dp[n] - 1; // no skip is needed after the last streak
    }
}
