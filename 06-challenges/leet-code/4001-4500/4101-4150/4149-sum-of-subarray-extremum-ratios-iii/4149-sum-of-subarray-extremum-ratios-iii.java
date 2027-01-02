// https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iii/

// Solution: Count Subarrays of Equal Elements (Runs) — O(n) time, O(1) space
class Solution {
    public long extremumRatioSum(int[] nums) {
        long ans = 0;
        long run = 0; // length of the run of equal values ending at the current index
        for (int i = 0; i < nums.length; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) {
                run++;
            } else {
                run = 1;
            }
            ans += run; // subarrays of equal values ending at i
        }
        return ans;
    }
}
