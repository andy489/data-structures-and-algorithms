# https://leetcode.com/problems/minimum-space-wasted-from-packaging/

from typing import List
import bisect

class Solution:
    def minWastedSpace(self, packages: List[int], boxes: List[List[int]]) -> int:
        MOD = 10 ** 9 + 7
        packages.sort()
        n = len(packages)
        prefix = [0] * (n + 1)
        for i, p in enumerate(packages):
            prefix[i + 1] = prefix[i] + p
        best = float('inf')
        for supplier in boxes:
            supplier.sort()
            if supplier[-1] < packages[-1]:
                continue
            waste = 0
            prev = 0
            for box in supplier:
                pos = bisect.bisect_right(packages, box)
                if pos == prev:
                    continue
                count = pos - prev
                waste += count * box - (prefix[pos] - prefix[prev])
                prev = pos
            best = min(best, waste)
        if best == float('inf'):
            return -1
        return best % MOD
