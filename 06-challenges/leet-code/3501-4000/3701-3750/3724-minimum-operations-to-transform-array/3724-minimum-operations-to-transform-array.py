# https://leetcode.com/problems/minimum-operations-to-transform-array/

class Solution:
    def minOperations(self, nums1: list[int], nums2: list[int]) -> int:
        n = len(nums1)
        target = nums2[n]
        total = 1  # the single append operation
        extra = float('inf')  # cheapest extra cost to make the copy reach target
        for a, b in zip(nums1, nums2):
            total += abs(a - b)
            lo, hi = min(a, b), max(a, b)
            dist = 0
            if target < lo:
                dist = lo - target
            elif target > hi:
                dist = target - hi
            extra = min(extra, dist)
        return total + extra
