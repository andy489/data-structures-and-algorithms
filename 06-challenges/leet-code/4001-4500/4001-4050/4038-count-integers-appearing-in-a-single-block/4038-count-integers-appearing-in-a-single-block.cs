// https://leetcode.com/problems/count-integers-appearing-in-a-single-block/

// Solution: Count Blocks per Value — O(n) time, O(n) space
public class Solution {
    public int CountSpecialIntegers(int[] nums) {
        Dictionary<int, int> blockCountByValue = new Dictionary<int, int>();
        for (int i = 0; i < nums.Length; i++) {
            if (i == 0 || nums[i] != nums[i - 1]) {
                blockCountByValue[nums[i]] = blockCountByValue.GetValueOrDefault(nums[i], 0) + 1;
            }
        }
        int special = 0;
        foreach (int cnt in blockCountByValue.Values) {
            if (cnt == 1) {
                special++;
            }
        }
        return special;
    }
}
