# https://leetcode.com/problems/sum-of-decoded-numbers/

class Solution:
    def sumDecoded(self, nums: list[int]) -> int:
        MOD = 1_000_000_007
        total = 0
        for num in nums:
            s = str(num)
            width = int(s[-1])
            d = s[:-1]
            x = int(d[:width])
            y = int(d[width:])
            total = (total + pow(x, y, MOD)) % MOD
        return total
