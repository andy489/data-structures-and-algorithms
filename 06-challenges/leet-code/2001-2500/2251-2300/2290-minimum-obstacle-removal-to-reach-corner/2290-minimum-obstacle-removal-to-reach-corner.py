# https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/

from collections import deque


class Solution:
    def minimumObstacles(self, grid: list[list[int]]) -> int:
        m, n = len(grid), len(grid[0])
        dist = [float("inf")] * (m * n)
        dist[0] = 0
        dq = deque([0])
        while dq:
            cell = dq.popleft()
            r, c = divmod(cell, n)
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if nr < 0 or nr >= m or nc < 0 or nc >= n:
                    continue
                nd = dist[cell] + grid[nr][nc]
                nxt = nr * n + nc
                if nd < dist[nxt]:
                    dist[nxt] = nd
                    if grid[nr][nc] == 0:
                        dq.appendleft(nxt)
                    else:
                        dq.append(nxt)
        return dist[m * n - 1]
