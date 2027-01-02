# https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/

class Solution:
    def minCost(self, grid: list[list[int]], k: int) -> int:
        m, n = len(grid), len(grid[0])
        INF = float('inf')
        dr = [-1, 1, 0, 0]
        dc = [0, 0, -1, 1]
        # dp[d][r][c]: min cost of a path ending at (r, c) whose last move has direction d, using at most t turns
        prev = [[[INF] * n for _ in range(m)] for _ in range(4)]
        cur = [[[INF] * n for _ in range(m)] for _ in range(4)]
        for t in range(k + 1):
            for d in range(4):
                # scan so that the cell behind (r, c) in direction d is processed before (r, c)
                rows = range(m - 1, -1, -1) if dr[d] < 0 else range(m)
                cols = range(n - 1, -1, -1) if dc[d] < 0 else range(n)
                for r in rows:
                    for c in cols:
                        best = INF
                        if r == 0 and c == 0:
                            best = 0  # the path starts here, the first move is free
                        pr, pc = r - dr[d], c - dc[d]  # the cell we came from
                        if 0 <= pr < m and 0 <= pc < n:
                            best = min(best, cur[d][pr][pc])  # keep going straight
                            if t > 0:
                                for e in range(4):
                                    if e != d:
                                        best = min(best, prev[e][pr][pc])  # turn while leaving (pr, pc), one more turn used
                        cur[d][r][c] = best + grid[r][c]
            prev, cur = cur, prev
        answer = min(prev[d][m - 1][n - 1] for d in range(4))
        return -1 if answer == INF else answer
