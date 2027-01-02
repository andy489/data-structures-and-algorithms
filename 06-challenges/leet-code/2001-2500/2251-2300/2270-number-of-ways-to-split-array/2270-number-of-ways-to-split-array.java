// https://leetcode.com/problems/number-of-ways-to-split-array/

// Solution: Running Prefix Sum — O(n) time, O(1) space
class Solution {
    public int waysToSplitArray(int[] nums) {
        int n = nums.length;
        long total = 0;
        for (int x : nums) {
            total += x;
        }
        long left = 0;
        int count = 0;
        for (int i = 0; i < n - 1; i++) {
            left += nums[i];
            if (left >= total - left) {
                count++;
            }
        }
        return count;
    }
}
