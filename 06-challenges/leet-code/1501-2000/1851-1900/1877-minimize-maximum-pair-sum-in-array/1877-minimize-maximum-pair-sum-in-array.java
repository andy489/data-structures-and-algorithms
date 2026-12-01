// https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/

// Solution: Sort + Two Pointers — O(n log n) time, O(1) space
class Solution {
    public int minPairSum(int[] nums) {
        Arrays.sort(nums);
        int n = nums.length;
        int maxPairSum = 0;
        for (int i = 0; i < n / 2; i++) {
            maxPairSum = Math.max(maxPairSum, nums[i] + nums[n - 1 - i]);
        }
        return maxPairSum;
    }
}
