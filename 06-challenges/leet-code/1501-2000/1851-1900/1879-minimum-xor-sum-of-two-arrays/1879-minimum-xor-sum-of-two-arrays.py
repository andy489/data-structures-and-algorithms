# https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/

from typing import List

class Solution:
    def minimumXORSum(self, nums1: List[int], nums2: List[int]) -> int:
        n = len(nums1)
        INF = float('inf')
        dp = [INF] * (1 << n)
        dp[0] = 0
        for mask in range(1 << n):
            if dp[mask] == INF:
                continue
            i = bin(mask).count('1')
            if i == n:
                break
            for j in range(n):
                if not (mask >> j & 1):
                    nxt = mask | (1 << j)
                    dp[nxt] = min(dp[nxt], dp[mask] + (nums1[i] ^ nums2[j]))
        return dp[(1 << n) - 1]
