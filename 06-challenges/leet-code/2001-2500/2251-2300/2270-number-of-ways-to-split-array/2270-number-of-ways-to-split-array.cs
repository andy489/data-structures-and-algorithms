// https://leetcode.com/problems/number-of-ways-to-split-array/

// Solution: Running Prefix Sum — O(n) time, O(1) space
public class Solution {
    public int WaysToSplitArray(int[] nums) {
        int n = nums.Length;
        long total = 0;
        foreach (int x in nums) {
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
