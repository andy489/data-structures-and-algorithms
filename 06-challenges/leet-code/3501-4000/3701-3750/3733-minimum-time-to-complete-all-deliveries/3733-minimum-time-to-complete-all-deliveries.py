# https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/

from math import gcd


class Solution:
    def minimumTime(self, d: list[int], r: list[int]) -> int:
        lcm = r[0] // gcd(r[0], r[1]) * r[1]
        lo, hi = 1, 10 ** 11
        while lo < hi:
            mid = (lo + hi) // 2
            ok = (d[0] <= mid - mid // r[0]
                  and d[1] <= mid - mid // r[1]
                  and d[0] + d[1] <= mid - mid // lcm)
            if ok:
                hi = mid
            else:
                lo = mid + 1
        return lo
