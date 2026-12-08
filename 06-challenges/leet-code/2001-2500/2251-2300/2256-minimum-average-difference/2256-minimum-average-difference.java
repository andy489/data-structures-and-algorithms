// https://leetcode.com/problems/minimum-average-difference/

// Solution: Prefix Sum — O(n) time, O(1) space
class Solution {
    public int minimumAverageDifference(int[] nums) {
        int n = nums.length;
        long total = 0;
        for (int x : nums) {
            total += x;
        }

        long prefix = 0;
        long best = Long.MAX_VALUE;
        int ans = 0;
        for (int i = 0; i < n; i++) {
            prefix += nums[i];
            long left = prefix / (i + 1);
            long right = i == n - 1 ? 0 : (total - prefix) / (n - i - 1);
            long diff = Math.abs(left - right);
            if (diff < best) {
                best = diff;
                ans = i;
            }
        }
        return ans;
    }
}
