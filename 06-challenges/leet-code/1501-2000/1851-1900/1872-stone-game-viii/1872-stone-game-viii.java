// https://leetcode.com/problems/stone-game-viii/

// Solution: Suffix DP on Prefix Sums — O(n) time, O(1) space
class Solution {
    public int stoneGameVIII(int[] stones) {
        int n = stones.length;
        // Build prefix sums in-place
        for (int i = 1; i < n; i++) {
            stones[i] += stones[i - 1];
        }
        // dp[i] = best score difference the current player can achieve
        // when the opponent last stopped at index i.
        // dp[n-1] = prefix[n-1] (forced last choice)
        // dp[i] = max(prefix[i] - dp[i+1], dp[i+1]) = suffix max of (prefix[i] - dp[i+1])
        // We scan right to left keeping a running best.
        int best = stones[n - 1];
        for (int i = n - 2; i >= 1; i--) {
            best = Math.max(best, stones[i] - best);
        }
        return best;
    }
}
