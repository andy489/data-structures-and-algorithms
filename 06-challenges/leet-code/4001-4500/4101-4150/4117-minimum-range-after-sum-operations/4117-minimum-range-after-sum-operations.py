# https://leetcode.com/problems/minimum-range-after-sum-operations/

class Solution:
    def minRange(self, a: int, b: int, c: int) -> int:
        x = min(a, b, c)
        z = max(a, b, c)
        y = a + b + c - x - z
        return min(z - x, y)
