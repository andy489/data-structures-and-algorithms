// https://leetcode.com/problems/game-of-divisible-sums/

// Solution: Suffix DP on the Score Difference — O(n) time, O(n) space
public class Solution {
    public long MaxDifference(int[] nums) {
        int n = nums.Length;
        long[] dp = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            long one = nums[i];
            long best;
            if (one % 3 == 0) {
                best = one - dp[i + 1];
            } else {
                best = one + dp[i + 1];
            }
            if (i + 2 <= n) {
                long two = (long) nums[i] + nums[i + 1];
                long option;
                if (two % 3 == 0) {
                    option = two - dp[i + 2];
                } else {
                    option = two + dp[i + 2];
                }
                best = Math.Max(best, option);
            }
            dp[i] = best;
        }
        return dp[0];
    }
}
