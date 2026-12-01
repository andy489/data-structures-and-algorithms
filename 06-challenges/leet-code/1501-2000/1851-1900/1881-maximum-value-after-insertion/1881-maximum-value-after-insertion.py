# https://leetcode.com/problems/maximum-value-after-insertion/

class Solution:
    def maxValue(self, n: str, x: int) -> str:
        negative = n[0] == '-'
        start = 1 if negative else 0
        for i in range(start, len(n)):
            digit = int(n[i])
            if (not negative and digit < x) or (negative and digit > x):
                return n[:i] + str(x) + n[i:]
        return n + str(x)
