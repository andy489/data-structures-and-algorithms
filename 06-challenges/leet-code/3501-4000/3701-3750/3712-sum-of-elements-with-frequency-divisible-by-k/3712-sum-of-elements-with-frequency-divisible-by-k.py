# https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/

from collections import Counter


class Solution:
    def sumDivisibleByK(self, nums: list[int], k: int) -> int:
        countByValue = Counter(nums)
        total = 0
        for v, f in countByValue.items():
            if f % k == 0:
                total += v * f
        return total
