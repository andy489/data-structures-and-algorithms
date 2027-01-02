// https://leetcode.com/problems/minimum-queen-moves-to-reach-target/

// Solution: Case Analysis — O(1) time, O(1) space
class Solution {
    public int minQueenMoves(int[] source, int[] target) {
        int dr = Math.abs(source[0] - target[0]);
        int dc = Math.abs(source[1] - target[1]);

        if (dr == 0 && dc == 0) {
            return 0;
        }

        if (dr == 0 || dc == 0 || dr == dc) {
            return 1;
        }

        return 2;
    }
}
