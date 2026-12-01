# https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/

from functools import lru_cache

class Solution:
    def earliestAndLatest(self, n: int, firstPlayer: int, secondPlayer: int) -> list[int]:
        @lru_cache(maxsize=None)
        def dfs(n: int, f: int, s: int) -> tuple[int, int]:
            if f + s == n + 1:
                return (1, 1)
            half = (n + 1) // 2
            # mirror: use left-side positions of both players
            sf, ss = f, n + 1 - s  # sf < ss since f + s < n+1
            lo, hi = float('inf'), 0
            for nf in range(1, sf + 1):
                for ns in range(nf + 1, half + 1):
                    sub = dfs(half, nf, ns)
                    lo = min(lo, sub[0] + 1)
                    hi = max(hi, sub[1] + 1)
            return (lo, hi)

        f = min(firstPlayer, secondPlayer)
        s = max(firstPlayer, secondPlayer)
        result = dfs(n, f, s)
        return [result[0], result[1]]
