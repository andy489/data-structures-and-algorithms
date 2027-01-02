// https://leetcode.com/problems/count-integers-appearing-in-a-single-block/

// Solution: Count Blocks per Value — O(n) time, O(n) space
class Solution {
    public int countSpecialIntegers(int[] nums) {
        HashMap<Integer, Integer> blockCountByValue = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            if (i == 0 || nums[i] != nums[i - 1]) {
                blockCountByValue.merge(nums[i], 1, Integer::sum);
            }
        }
        int special = 0;
        for (int cnt : blockCountByValue.values()) {
            if (cnt == 1) {
                special++;
            }
        }
        return special;
    }
}
