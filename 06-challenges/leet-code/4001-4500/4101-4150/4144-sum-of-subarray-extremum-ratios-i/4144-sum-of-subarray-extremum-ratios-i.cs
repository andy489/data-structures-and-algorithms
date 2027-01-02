// https://leetcode.com/problems/sum-of-subarray-extremum-ratios-i/

// Solution: Enumerate All Subarrays with Running Max and Min — O(n^2) time, O(1) space
public class Solution {
    public double ExtremumRatioSum(int[] nums) {
        int n = nums.Length;
        double ans = 0;
        for (int i = 0; i < n; i++) {
            int mx = nums[i];
            int mn = nums[i];
            for (int j = i; j < n; j++) {
                mx = Math.Max(mx, nums[j]);
                mn = Math.Min(mn, nums[j]);
                ans += (double) mx / mn;
            }
        }
        return ans;
    }
}
