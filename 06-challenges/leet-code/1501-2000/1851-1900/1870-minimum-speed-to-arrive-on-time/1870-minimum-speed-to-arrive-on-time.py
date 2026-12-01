# https://leetcode.com/problems/minimum-speed-to-arrive-on-time/

import math
from typing import List


class Solution:
    def minSpeedOnTime(self, dist: List[int], hour: float) -> int:
        n = len(dist)
        if n > 1 and hour <= n - 1:
            return -1

        def can_arrive(speed: int) -> bool:
            elapsed = 0.0
            for i in range(n - 1):
                elapsed += math.ceil(dist[i] / speed)
            elapsed += dist[-1] / speed
            return elapsed <= hour

        lo, hi, ans = 1, 10_000_000, -1
        while lo <= hi:
            mid = (lo + hi) // 2
            if can_arrive(mid):
                ans = mid
                hi = mid - 1
            else:
                lo = mid + 1
        return ans
