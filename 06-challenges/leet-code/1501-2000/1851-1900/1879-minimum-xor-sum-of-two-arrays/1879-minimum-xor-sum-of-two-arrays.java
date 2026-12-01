// https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/

// Solution: Bitmask DP — O(n · 2^n) time, O(2^n) space
class Solution {
    public int minimumXORSum(int[] nums1, int[] nums2) {
        int n = nums1.length;
        int[] dp = new int[1 << n];
        for (int mask = 1; mask < (1 << n); mask++) {
            dp[mask] = Integer.MAX_VALUE;
        }
        for (int mask = 0; mask < (1 << n); mask++) {
            if (dp[mask] == Integer.MAX_VALUE) {
                continue;
            }
            int i = Integer.bitCount(mask);
            if (i == n) {
                break;
            }
            for (int j = 0; j < n; j++) {
                if ((mask & (1 << j)) == 0) {
                    int next = mask | (1 << j);
                    dp[next] = Math.min(dp[next], dp[mask] + (nums1[i] ^ nums2[j]));
                }
            }
        }
        return dp[(1 << n) - 1];
    }
}
