# https://leetcode.com/problems/sum-of-floored-pairs/

from typing import List

class Solution:
    def sumOfFlooredPairs(self, nums: List[int]) -> int:
        MOD = 1_000_000_007
        max_val = max(nums)

        freq = [0] * (max_val + 1)
        for x in nums:
            freq[x] += 1

        prefix = [0] * (max_val + 2)
        for i in range(1, max_val + 1):
            prefix[i] = prefix[i - 1] + freq[i]

        ans = 0
        for v in range(1, max_val + 1):
            if freq[v] == 0:
                continue
            k = 1
            while k * v <= max_val:
                lo = k * v
                hi = min((k + 1) * v - 1, max_val)
                count_in_range = prefix[hi] - prefix[lo - 1]
                ans = (ans + freq[v] * k * count_in_range) % MOD
                k += 1

        return ans
