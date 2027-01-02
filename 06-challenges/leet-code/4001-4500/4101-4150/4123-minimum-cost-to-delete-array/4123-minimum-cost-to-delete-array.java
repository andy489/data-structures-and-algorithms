// https://leetcode.com/problems/minimum-cost-to-delete-array/

// Solution: Even-Size Minimum Subset Sum of the Interior — O(n) time, O(1) space
class Solution {
    public long minCost(int[] nums) {
        int n = nums.length;
        long even = 0; // best sum of an even-sized subset of the interior seen so far
        long odd = Long.MAX_VALUE / 2; // best sum of an odd-sized subset (none yet)
        for (int i = 1; i < n - 1; i++) {
            long x = nums[i];
            long nextEven = Math.min(even, odd + x);
            long nextOdd = Math.min(odd, even + x);
            even = nextEven;
            odd = nextOdd;
        }
        return nums[0] + (long) nums[n - 1] + even;
    }
}
