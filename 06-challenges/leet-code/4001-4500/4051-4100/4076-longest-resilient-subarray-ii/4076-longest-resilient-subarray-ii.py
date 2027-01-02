# https://leetcode.com/problems/longest-resilient-subarray-ii/

from math import gcd


class Solution:
    def resilientSubarray(self, nums: list[int], k: int) -> int:
        n = len(nums)
        best = 0

        i = 0
        while i < n:
            r = nums[i] % k
            j = i
            while j < n and nums[j] % k == r:
                j += 1

            length = j - i
            g = k // gcd(r, k)
            best = max(best, 1 + ((length - 1) // g) * g)
            i = j

        return best
