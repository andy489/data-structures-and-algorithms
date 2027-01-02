# https://leetcode.com/problems/maximize-pair-strength-using-gcd/

from math import gcd


class Solution:
    def maxPairStrength(self, nums: list[int]) -> int:
        n = len(nums)
        best = 0
        for i in range(n):
            for j in range(i + 1, n):
                g = gcd(nums[i], nums[j])
                strength = (nums[i] // g) * (nums[j] // g)
                if strength > best:
                    best = strength
        return best
