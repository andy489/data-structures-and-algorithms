// https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/

// Solution: DP over Prime Index Gaps — O(n^2) time, O(n) space
public class Solution {
    public int LongestGoodSubsequence(int[] nums) {
        int n = nums.Length;
        bool[] isPrime = new bool[n + 1];
        Array.Fill(isPrime, true);
        isPrime[0] = false;
        if (n >= 1) {
            isPrime[1] = false;
        }
        for (int p = 2; (long) p * p <= n; p++) {
            if (isPrime[p]) {
                for (int m = p * p; m <= n; m += p) {
                    isPrime[m] = false;
                }
            }
        }

        int[] dp = new int[n];
        int ans = 1;
        for (int j = 0; j < n; j++) {
            dp[j] = 1;
            for (int i = 0; i < j; i++) {
                if (isPrime[j - i] && dp[i] + 1 > dp[j]) {
                    dp[j] = dp[i] + 1;
                }
            }
            if (dp[j] > ans) {
                ans = dp[j];
            }
        }
        return ans;
    }
}
