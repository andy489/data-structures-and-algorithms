# https://leetcode.com/problems/cyclically-shift-rows-and-columns/


class Solution:
    def cyclicShift(self, n: int, grid: list[list[int]], rowShift: list[int], colShift: list[int]) -> list[list[int]]:
        shifted_rows = [[0] * n for _ in range(n)]
        for i in range(n):
            for j in range(n):
                shifted_rows[i][(j - rowShift[i] + n) % n] = grid[i][j]

        result = [[0] * n for _ in range(n)]
        for i in range(n):
            for j in range(n):
                result[(i - colShift[j] + n) % n][j] = shifted_rows[i][j]

        return result
