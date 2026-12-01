# https://leetcode.com/problems/maximum-number-of-removable-characters/

from typing import List


class Solution:
    def maximumRemovals(self, s: str, p: str, removable: List[int]) -> int:
        def is_subseq(k: int) -> bool:
            removed = set(removable[:k])
            j = 0
            for i in range(len(s)):
                if i not in removed and s[i] == p[j]:
                    j += 1
                    if j == len(p):
                        return True
            return j == len(p)

        lo, hi, ans = 0, len(removable), 0
        while lo <= hi:
            mid = (lo + hi) // 2
            if is_subseq(mid):
                ans = mid
                lo = mid + 1
            else:
                hi = mid - 1
        return ans
