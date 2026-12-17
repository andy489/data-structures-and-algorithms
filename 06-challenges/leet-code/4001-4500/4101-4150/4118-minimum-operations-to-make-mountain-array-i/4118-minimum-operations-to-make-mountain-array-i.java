// https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/

// Solution: Prefix/Suffix DP over Values — O(n * V) time, O(n * V) space
class Solution {
    public int minOperations(int[] nums) {
        int n = nums.length;
        if (n < 3) {
            return -1;
        }

        int maxVal = 0;
        for (int x : nums) {
            maxVal = Math.max(maxVal, x);
        }
        int V = maxVal + n + 1;
        int INF = 100_000_000;

        // inc[i][v] = min cost for t[0..i] strictly increasing with t[i] = v
        int[][] inc = new int[n][V + 1];
        for (int v = 1; v <= V; v++) {
            inc[0][v] = Math.abs(nums[0] - v);
        }
        for (int i = 1; i < n; i++) {
            int best = INF; // min of inc[i - 1][u] for u < v
            for (int v = 1; v <= V; v++) {
                inc[i][v] = best + Math.abs(nums[i] - v);
                best = Math.min(best, inc[i - 1][v]);
            }
        }

        // dec[i][v] = min cost for t[i..n-1] strictly decreasing with t[i] = v
        int[][] dec = new int[n][V + 1];
        for (int v = 1; v <= V; v++) {
            dec[n - 1][v] = Math.abs(nums[n - 1] - v);
        }
        for (int i = n - 2; i >= 0; i--) {
            int best = INF; // min of dec[i + 1][u] for u < v
            for (int v = 1; v <= V; v++) {
                dec[i][v] = best + Math.abs(nums[i] - v);
                best = Math.min(best, dec[i + 1][v]);
            }
        }

        int ans = INF;
        for (int p = 1; p < n - 1; p++) {
            for (int v = 1; v <= V; v++) {
                ans = Math.min(ans, inc[p][v] + dec[p][v] - Math.abs(nums[p] - v));
            }
        }
        return ans;
    }
}
