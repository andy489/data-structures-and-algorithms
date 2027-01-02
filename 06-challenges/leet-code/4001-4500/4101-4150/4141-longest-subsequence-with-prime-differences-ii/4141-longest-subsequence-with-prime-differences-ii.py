# https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/

class Solution:
    def longestGoodSubsequence(self, nums: list[int]) -> int:
        n = len(nums)
        max_diff = max(nums) - min(nums)

        is_prime = bytearray([1]) * (max_diff + 2)
        is_prime[0] = 0
        is_prime[1] = 0
        p = 2
        while p * p <= max_diff:
            if is_prime[p]:
                is_prime[p * p:max_diff + 1:p] = bytes(len(range(p * p, max_diff + 1, p)))
            p += 1

        dp = [1] * n
        for j in range(n):
            for i in range(j):
                if is_prime[abs(nums[j] - nums[i])] and dp[i] + 1 > dp[j]:
                    dp[j] = dp[i] + 1
        return max(dp)
