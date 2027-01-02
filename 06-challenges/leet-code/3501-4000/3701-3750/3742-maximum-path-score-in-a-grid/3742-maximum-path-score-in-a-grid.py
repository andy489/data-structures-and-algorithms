# https://leetcode.com/problems/maximum-path-score-in-a-grid/

class Solution:
    def maxPathScore(self, grid: list[list[int]], k: int) -> int:
        m, n = len(grid), len(grid[0])
        maxCost = min(k, m + n - 2)  # a path has at most m + n - 1 cells, the first is free
        # dp[j][c] = best score at the current row's column j with total cost exactly c, -1 if unreachable
        dp = [[-1] * (maxCost + 1) for _ in range(n)]
        dp[0][0] = 0
        for i in range(m):
            for j in range(n):
                if i == 0 and j == 0:
                    continue
                score = grid[i][j]
                cost = 0 if score == 0 else 1
                cur = dp[j]
                left = dp[j - 1] if j > 0 else None
                for c in range(maxCost, -1, -1):
                    if c < cost:
                        cur[c] = -1
                        continue
                    best = cur[c - cost]  # from above (previous row value, not yet overwritten)
                    if left is not None and left[c - cost] > best:
                        best = left[c - cost]  # from the left (already updated)
                    cur[c] = -1 if best < 0 else best + score
        return max(max(dp[n - 1]), -1)
