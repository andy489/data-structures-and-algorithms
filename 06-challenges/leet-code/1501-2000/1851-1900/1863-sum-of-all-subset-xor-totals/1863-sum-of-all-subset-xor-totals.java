// https://leetcode.com/problems/sum-of-all-subset-xor-totals/

// Solution: Bit Manipulation — O(n) time, O(1) space
class Solution {
    public int subsetXORSum(int[] nums) {
        int orAll = 0;

        for (int num : nums) {
            orAll |= num;
        }

        return orAll << (nums.length - 1);
    }
}
