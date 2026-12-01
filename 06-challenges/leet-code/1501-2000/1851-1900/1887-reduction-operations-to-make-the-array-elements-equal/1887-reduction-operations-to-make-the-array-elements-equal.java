// https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/

// Solution: Sort + Level Count — O(n log n) time, O(1) space
class Solution {
    public int reductionOperations(int[] nums) {
        Arrays.sort(nums);
        int ops = 0;
        int levels = 0;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] != nums[i - 1]) {
                levels++;
            }
            ops += levels;
        }
        return ops;
    }
}
