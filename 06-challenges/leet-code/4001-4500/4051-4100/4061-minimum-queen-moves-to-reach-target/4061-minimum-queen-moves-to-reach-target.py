# https://leetcode.com/problems/minimum-queen-moves-to-reach-target/


class Solution:
    def minQueenMoves(self, source: list[int], target: list[int]) -> int:
        dr = abs(source[0] - target[0])
        dc = abs(source[1] - target[1])

        if dr == 0 and dc == 0:
            return 0

        if dr == 0 or dc == 0 or dr == dc:
            return 1

        return 2
