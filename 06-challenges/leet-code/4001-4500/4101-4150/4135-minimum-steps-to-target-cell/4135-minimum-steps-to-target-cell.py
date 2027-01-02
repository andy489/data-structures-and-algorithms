# https://leetcode.com/problems/minimum-steps-to-target-cell/

from collections import deque


class Solution:
    def minStepsToTarget(self, grid: list[list[int]], target: list[int]) -> int:
        m, n = len(grid), len(grid[0])
        # bit 0 = Up, bit 1 = Right, bit 2 = Down, bit 3 = Left
        dr = (-1, 0, 1, 0)
        dc = (0, 1, 0, -1)
        dist = [[-1] * n for _ in range(m)]
        queue = deque()
        for r in range(m):
            for c in range(n):
                mask = grid[r][c]
                entrance = ((r == 0 and mask & 1)
                            or (c == n - 1 and mask & 2)
                            or (r == m - 1 and mask & 4)
                            or (c == 0 and mask & 8))
                if entrance:
                    dist[r][c] = 1
                    queue.append((r, c))
        while queue:
            r, c = queue.popleft()
            for d in range(4):
                if not (grid[r][c] >> d) & 1:
                    continue
                nr, nc = r + dr[d], c + dc[d]
                if nr < 0 or nr >= m or nc < 0 or nc >= n or dist[nr][nc] != -1:
                    continue
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))
        return dist[target[0]][target[1]]
