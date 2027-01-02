// https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/

// Solution: Color Parity + Diagonal Check — O(1) time, O(1) space
public class Solution {
    public int MinBishopMoves(int[] source, int[] target) {
        int dr = source[0] - target[0];
        int dc = source[1] - target[1];
        if (((dr + dc) & 1) != 0) {
            return -1; // a bishop never changes the color of its square
        }
        if (Math.Abs(dr) == Math.Abs(dc)) {
            return 1; // same diagonal, one move
        }
        return 2; // same color, different diagonals: two diagonals of the same color always cross on the board
    }
}
