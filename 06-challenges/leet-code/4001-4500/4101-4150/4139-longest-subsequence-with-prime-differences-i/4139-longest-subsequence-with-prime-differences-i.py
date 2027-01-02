# https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/

class Solution:
    def longestGoodSubsequence(self, nums: list[int]) -> int:
        n = len(nums)
        is_prime = [True] * (n + 1)
        is_prime[0] = False
        if n >= 1:
            is_prime[1] = False
        p = 2
        while p * p <= n:
            if is_prime[p]:
                for m in range(p * p, n + 1, p):
                    is_prime[m] = False
            p += 1

        dp = [1] * n
        for j in range(n):
            for i in range(j):
                if is_prime[j - i] and dp[i] + 1 > dp[j]:
                    dp[j] = dp[i] + 1
        return max(dp)
