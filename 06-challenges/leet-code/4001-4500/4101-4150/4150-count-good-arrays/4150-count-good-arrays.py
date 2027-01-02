# https://leetcode.com/problems/count-good-arrays/

class Solution:
    def countGoodArrays(self, nums: list[int]) -> int:
        MOD = 10 ** 9 + 7
        max_val = 100
        # ways[v] = number of good prefixes ending with value v
        ways = [0] * (max_val + 2)
        for v in range(1, nums[0] + 1):
            ways[v] = 1
        for i in range(1, len(nums)):
            nxt = [0] * (max_val + 2)
            for v in range(1, nums[i] + 1):
                nxt[v] = (ways[v - 1] + ways[v] + ways[v + 1]) % MOD
            ways = nxt
        return sum(ways) % MOD
