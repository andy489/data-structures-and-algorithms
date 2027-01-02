// https://leetcode.com/problems/minimum-value-of-merged-integers/

// Solution: Pairwise Concatenation by Arithmetic — O(n) time, O(1) space
class Solution {
    public int minMergedInteger(int[] nums) {
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < nums.length; i += 2) {
            int shift = 1;
            while (shift <= nums[i + 1]) {
                shift *= 10;
            }
            best = Math.min(best, nums[i] * shift + nums[i + 1]);
        }
        return best;
    }
}
