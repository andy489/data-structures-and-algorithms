// https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/

// Solution: Raise Everything to the Maximum — O(n) time, O(1) space
class Solution {
    public int minMoves(int[] nums) {
        int maxValue = 0;
        for (int x : nums) {
            maxValue = Math.max(maxValue, x);
        }
        int moves = 0;
        for (int x : nums) {
            moves += maxValue - x;
        }
        return moves;
    }
}
