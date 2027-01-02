# https://leetcode.com/problems/count-valid-suffix-sorts-i/

from collections import Counter


class Solution:
    def countSuffix(self, nums: list[int], target: list[int]) -> int:
        n = len(nums)

        if Counter(nums) != Counter(target):
            return 0

        p = 0  # length of the longest common prefix
        while p < n and nums[p] == target[p]:
            p += 1

        q = n - 1  # start of the maximal non-increasing tail of target
        while q > 0 and target[q - 1] >= target[q]:
            q -= 1

        return max(0, min(p, n - 1) - q + 1)
