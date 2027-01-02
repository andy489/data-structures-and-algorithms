// https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/

// Solution: DP with Sieve of Differences — O(n^2 + V log log V) time, O(n + V) space
public class Solution {
    public int LongestGoodSubsequence(int[] nums) {
        int n = nums.Length;
        int lo = nums[0];
        int hi = nums[0];
        foreach (int x in nums) {
            lo = Math.Min(lo, x);
            hi = Math.Max(hi, x);
        }
        int maxDiff = hi - lo;

        bool[] isPrime = new bool[maxDiff + 2];
        Array.Fill(isPrime, true);
        isPrime[0] = false;
        isPrime[1] = false;
        for (int p = 2; (long) p * p <= maxDiff; p++) {
            if (isPrime[p]) {
                for (int m = p * p; m <= maxDiff; m += p) {
                    isPrime[m] = false;
                }
            }
        }

        int[] dp = new int[n];
        int ans = 1;
        for (int j = 0; j < n; j++) {
            dp[j] = 1;
            for (int i = 0; i < j; i++) {
                if (isPrime[Math.Abs(nums[j] - nums[i])] && dp[i] + 1 > dp[j]) {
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
