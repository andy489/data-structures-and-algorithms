# https://leetcode.com/problems/maximum-valid-split-positions-i/

from math import gcd


class Solution:
    def maxValidSplits(self, nums: list[int]) -> int:
        n = len(nums)
        best = 0
        for removed in range(-1, n):  # -1 means "remove nothing"
            arr = nums if removed < 0 else nums[:removed] + nums[removed + 1:]
            m = len(arr)
            if m < 2:
                continue
            suffix = [0] * (m + 1)
            for i in range(m - 1, -1, -1):
                suffix[i] = gcd(suffix[i + 1], arr[i])
            prefix = 0
            score = 0
            for i in range(m - 1):
                prefix = gcd(prefix, arr[i])
                if prefix == suffix[i + 1]:
                    score += 1
            best = max(best, score)
        return best
