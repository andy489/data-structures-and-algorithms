# https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/


class Solution:
    def lastVisitedCell(self, grid: list[list[str]]) -> list[int]:
        m, n = len(grid), len(grid[0])
        seen = [[False] * n for _ in range(m)]
        step = {'L': (0, -1), 'R': (0, 1), 'U': (-1, 0), 'D': (1, 0)}

        r, c = 0, 0
        seen[r][c] = True
        while True:
            dr, dc = step[grid[r][c]]
            nr, nc = r + dr, c + dc
            if nr < 0 or nr >= m or nc < 0 or nc >= n or seen[nr][nc]:
                return [r, c]
            r, c = nr, nc
            seen[r][c] = True
