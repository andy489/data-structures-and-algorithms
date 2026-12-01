# https://leetcode.com/problems/sum-of-floored-pairs/

class Solution:
    def sumOfFlooredPairs(self, nums: list[int]) -> int:
        MOD = 10 ** 9 + 7
        M = max(nums)
        freq = [0] * (M + 1)
        for v in nums:
            freq[v] += 1
        prefix = [0] * (M + 2)
        for v in range(1, M + 1):
            prefix[v] = prefix[v - 1] + freq[v]
        ans = 0
        for d in range(1, M + 1):
            if freq[d] == 0:
                continue
            k = 1
            while k * d <= M:
                lo = k * d
                hi = min((k + 1) * d - 1, M)
                count = prefix[hi] - prefix[lo - 1]
                ans += k * count * freq[d]
                k += 1
        return ans % MOD
