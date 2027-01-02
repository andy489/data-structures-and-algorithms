# https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/

class Solution:
    def minBishopMoves(self, source: list[int], target: list[int]) -> int:
        dr = source[0] - target[0]
        dc = source[1] - target[1]
        if (dr + dc) % 2 != 0:
            return -1  # a bishop never changes the color of its square
        if abs(dr) == abs(dc):
            return 1  # same diagonal, one move
        return 2  # same color, different diagonals: two diagonals of the same color always cross on the board
