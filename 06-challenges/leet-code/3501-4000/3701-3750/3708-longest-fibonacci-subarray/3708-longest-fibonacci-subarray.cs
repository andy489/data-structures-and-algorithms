// https://leetcode.com/problems/longest-fibonacci-subarray/

// Solution: Single Pass with Current Run Length — O(n) time, O(1) space
public class Solution {
    public int LongestSubarray(int[] nums) {
        int best = 2;
        int cur = 2;
        for (int i = 2; i < nums.Length; i++) {
            if ((long) nums[i - 1] + nums[i - 2] == nums[i]) { // the sum can exceed int range
                cur++;
            } else {
                cur = 2;
            }
            best = Math.Max(best, cur);
        }
        return best;
    }
}
