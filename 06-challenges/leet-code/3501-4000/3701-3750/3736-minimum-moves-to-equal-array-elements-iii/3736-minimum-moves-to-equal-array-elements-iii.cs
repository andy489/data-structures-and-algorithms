// https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/

// Solution: Raise Everything to the Maximum — O(n) time, O(1) space
public class Solution {
    public int MinMoves(int[] nums) {
        int maxValue = 0;
        foreach (int x in nums) {
            maxValue = Math.Max(maxValue, x);
        }
        int moves = 0;
        foreach (int x in nums) {
            moves += maxValue - x;
        }
        return moves;
    }
}
