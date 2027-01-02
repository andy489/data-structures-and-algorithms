// https://leetcode.com/problems/count-subarrays-with-loose-bounds/

// Solution: Counting Subarrays Ending at Each Index — O(n) time, O(1) space
class Solution {
    public long countSubarrays(int[] nums, int minK, int maxK) {
        long result = 0;
        long run = 0; // length of the current streak of in-range elements
        for (int x : nums) {
            if (x >= minK && x <= maxK) {
                run++;
                result += run;
            } else {
                run = 0;
            }
        }
        return result;
    }
}
