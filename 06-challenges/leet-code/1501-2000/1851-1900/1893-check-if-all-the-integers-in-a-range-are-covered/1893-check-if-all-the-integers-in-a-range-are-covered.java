// https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/

// Solution: Difference Array — O(n + R) time, O(R) space
class Solution {
    public boolean isCovered(int[][] ranges, int left, int right) {
        int[] diff = new int[52]; // indices 1..50 used
        for (int[] range : ranges) {
            diff[range[0]]++;
            diff[range[1] + 1]--;
        }
        int coverage = 0;
        for (int i = 1; i <= right; i++) {
            coverage += diff[i];
            if (i >= left && coverage == 0) {
                return false;
            }
        }
        return true;
    }
}
