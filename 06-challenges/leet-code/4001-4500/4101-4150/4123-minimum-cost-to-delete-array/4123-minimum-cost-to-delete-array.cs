// https://leetcode.com/problems/minimum-cost-to-delete-array/

// Solution: Even-Size Minimum Subset Sum of the Interior — O(n) time, O(1) space
public class Solution {
    public long MinCost(int[] nums) {
        int n = nums.Length;
        long even = 0; // best sum of an even-sized subset of the interior seen so far
        long odd = long.MaxValue / 2; // best sum of an odd-sized subset (none yet)
        for (int i = 1; i < n - 1; i++) {
            long x = nums[i];
            long nextEven = Math.Min(even, odd + x);
            long nextOdd = Math.Min(odd, even + x);
            even = nextEven;
            odd = nextOdd;
        }
        return nums[0] + (long) nums[n - 1] + even;
    }
}
