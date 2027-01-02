// https://leetcode.com/problems/minimum-deletions-to-make-array-sharp/

// Solution: Count Adjacent Equal Pairs — O(n) time, O(1) space
class Solution {
    public int minDeletions(int[] nums) {
        int deletions = 0;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] == nums[i - 1]) {
                deletions++;
            }
        }
        return deletions;
    }
}
