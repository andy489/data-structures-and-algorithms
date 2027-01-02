// https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/

// Solution: Sort + Greedy — O(n log n) time, O(1) extra space
public class Solution {
    public int PartitionArray(int[] nums, int k) {
        Array.Sort(nums);
        int count = 1;
        int start = nums[0];
        foreach (int x in nums) {
            if (x - start > k) {
                count++;
                start = x;
            }
        }
        return count;
    }
}
