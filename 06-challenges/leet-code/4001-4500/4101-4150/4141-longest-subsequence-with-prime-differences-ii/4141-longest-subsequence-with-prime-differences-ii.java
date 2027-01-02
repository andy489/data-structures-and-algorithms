// https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/

// Solution: DP with Sieve of Differences — O(n^2 + V log log V) time, O(n + V) space
class Solution {
    public int longestGoodSubsequence(int[] nums) {
        int n = nums.length;
        int lo = nums[0];
        int hi = nums[0];
        for (int x : nums) {
            lo = Math.min(lo, x);
            hi = Math.max(hi, x);
        }
        int maxDiff = hi - lo;

        boolean[] isPrime = new boolean[maxDiff + 2];
        Arrays.fill(isPrime, true);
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
                if (isPrime[Math.abs(nums[j] - nums[i])] && dp[i] + 1 > dp[j]) {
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
