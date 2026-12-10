// https://leetcode.com/problems/replace-elements-in-an-array/

// Solution: Hash Map of Value → Index — O(n + m) time, O(n) space
class Solution {
    public int[] arrayChange(int[] nums, int[][] operations) {
        Map<Integer, Integer> position = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            position.put(nums[i], i);
        }

        for (int[] op : operations) {
            int idx = position.remove(op[0]);
            nums[idx] = op[1];
            position.put(op[1], idx);
        }
        return nums;
    }
}
