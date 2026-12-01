# https://leetcode.com/problems/largest-magic-square/

from typing import List


class Solution:
    def largestMagicSquare(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])

        row_pre = [[0] * (n + 1) for _ in range(m)]
        col_pre = [[0] * n for _ in range(m + 1)]

        for i in range(m):
            for j in range(n):
                row_pre[i][j + 1] = row_pre[i][j] + grid[i][j]
                col_pre[i + 1][j] = col_pre[i][j] + grid[i][j]

        def is_magic(r: int, c: int, k: int) -> bool:
            target = row_pre[r][c + k] - row_pre[r][c]

            for i in range(r, r + k):
                if row_pre[i][c + k] - row_pre[i][c] != target:
                    return False

            for j in range(c, c + k):
                if col_pre[r + k][j] - col_pre[r][j] != target:
                    return False

            if sum(grid[r + d][c + d] for d in range(k)) != target:
                return False

            if sum(grid[r + d][c + k - 1 - d] for d in range(k)) != target:
                return False

            return True

        best = 1
        for k in range(min(m, n), 1, -1):
            if k <= best:
                break
            for r in range(m - k + 1):
                for c in range(n - k + 1):
                    if is_magic(r, c, k):
                        best = k
        return best
