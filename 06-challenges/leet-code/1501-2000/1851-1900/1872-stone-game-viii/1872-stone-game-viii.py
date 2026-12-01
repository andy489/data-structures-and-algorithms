# https://leetcode.com/problems/stone-game-viii/

from typing import List


class Solution:
    def stoneGameVIII(self, stones: List[int]) -> int:
        n = len(stones)
        # Build prefix sums in-place
        for i in range(1, n):
            stones[i] += stones[i - 1]
        # dp[i] = best score difference current player achieves
        # when opponent last stopped at index i.
        # Scan right to left keeping running best = suffix max of (prefix[i] - best).
        best = stones[n - 1]
        for i in range(n - 2, 0, -1):
            best = max(best, stones[i] - best)
        return best
