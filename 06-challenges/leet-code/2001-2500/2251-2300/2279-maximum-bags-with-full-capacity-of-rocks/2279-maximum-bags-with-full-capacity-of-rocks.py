# https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/

# Solution: Greedy — Fill the Smallest Gaps First — O(n log n) time, O(n) space
class Solution:
    def maximumBags(self, capacity: list[int], rocks: list[int], additionalRocks: int) -> int:
        need = sorted(c - r for c, r in zip(capacity, rocks))
        full = 0
        for gap in need:
            if gap > additionalRocks:
                break
            additionalRocks -= gap
            full += 1
        return full
