// https://leetcode.com/problems/sum-of-subarray-extremum-ratios-i/

// Solution: Enumerate All Subarrays with Running Max and Min — O(n^2) time, O(1) space
class Solution {
    public double extremumRatioSum(int[] nums) {
        int n = nums.length;
        double ans = 0;
        for (int i = 0; i < n; i++) {
            int mx = nums[i];
            int mn = nums[i];
            for (int j = i; j < n; j++) {
                mx = Math.max(mx, nums[j]);
                mn = Math.min(mn, nums[j]);
                ans += (double) mx / mn;
            }
        }
        return ans;
    }
}
