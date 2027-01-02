// https://leetcode.com/problems/difference-between-peaks-and-valleys/

// Solution: Single Pass over Interior Indices — O(n) time, O(1) space
class Solution {
    public int peakValleyDifference(int[] nums) {
        int diff = 0;
        for (int i = 1; i < nums.length - 1; i++) {
            if (nums[i] > nums[i - 1] && nums[i] > nums[i + 1]) {
                diff += nums[i];
            } else if (nums[i] < nums[i - 1] && nums[i] < nums[i + 1]) {
                diff -= nums[i];
            }
        }
        return diff;
    }
}
