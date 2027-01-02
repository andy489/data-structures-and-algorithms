# https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/

class Solution:
    def hasValidPath(self, grid: list[list[str]]) -> bool:
        m, n = len(grid), len(grid[0])
        limit = m + n
        # reachable[j][b]: some path reaches column j of the current row with balance b
        reachable = [[False] * (limit + 1) for _ in range(n)]
        for i in range(m):
            for j in range(n):
                if i == 0 and j == 0:
                    incoming = [False] * (limit + 1)
                    incoming[0] = True
                else:
                    incoming = [
                        (i > 0 and reachable[j][b]) or (j > 0 and reachable[j - 1][b])
                        for b in range(limit + 1)
                    ]
                delta = 1 if grid[i][j] == '(' else -1
                nxt = [False] * (limit + 1)
                for b in range(limit + 1):
                    nb = b + delta
                    if incoming[b] and 0 <= nb <= limit:
                        nxt[nb] = True
                reachable[j] = nxt
        return reachable[n - 1][0]
