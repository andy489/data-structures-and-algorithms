# https://leetcode.com/problems/cutting-ribbons/

from typing import List


class Solution:
    def maxLength(self, ribbons: List[int], k: int) -> int:
        def can_cut(length: int) -> bool:
            return sum(r // length for r in ribbons) >= k

        lo, hi, ans = 1, max(ribbons), 0
        while lo <= hi:
            mid = (lo + hi) // 2
            if can_cut(mid):
                ans = mid
                lo = mid + 1
            else:
                hi = mid - 1
        return ans
