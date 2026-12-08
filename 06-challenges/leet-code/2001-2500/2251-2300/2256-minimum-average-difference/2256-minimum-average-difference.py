# https://leetcode.com/problems/minimum-average-difference/

class Solution:
    def minimumAverageDifference(self, nums: list[int]) -> int:
        n = len(nums)
        total = sum(nums)
        prefix = 0
        best = float('inf')
        ans = 0
        for i, x in enumerate(nums):
            prefix += x
            left = prefix // (i + 1)
            right = 0 if i == n - 1 else (total - prefix) // (n - i - 1)
            diff = abs(left - right)
            if diff < best:
                best = diff
                ans = i
        return ans
