# https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/

from typing import List
import bisect


class Solution:
    def chalkReplacer(self, chalk: List[int], k: int) -> int:
        prefix = []
        total = 0
        for c in chalk:
            total += c
            prefix.append(total)

        remainder = k % total
        return bisect.bisect_right(prefix, remainder)
