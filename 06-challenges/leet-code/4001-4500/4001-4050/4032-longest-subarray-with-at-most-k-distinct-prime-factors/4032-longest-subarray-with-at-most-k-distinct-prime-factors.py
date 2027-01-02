# https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/

class Solution:
    def longestSubarray(self, nums: list[int], k: int) -> int:
        limit = max(nums)
        # smallest prime factor of every number up to limit
        spf = list(range(limit + 1))
        i = 2
        while i * i <= limit:
            if spf[i] == i:
                for j in range(i * i, limit + 1, i):
                    if spf[j] == j:
                        spf[j] = i
            i += 1

        countByPrime = [0] * (limit + 1)  # how many window elements are divisible by the prime
        distinct = 0  # number of primes with a non-zero count
        ans = 0
        left = 0
        for right, x in enumerate(nums):
            while x > 1:
                p = spf[x]
                if countByPrime[p] == 0:
                    distinct += 1
                countByPrime[p] += 1
                while x % p == 0:
                    x //= p
            while distinct > k:
                y = nums[left]
                left += 1
                while y > 1:
                    p = spf[y]
                    countByPrime[p] -= 1
                    if countByPrime[p] == 0:
                        distinct -= 1
                    while y % p == 0:
                        y //= p
            ans = max(ans, right - left + 1)
        return ans
