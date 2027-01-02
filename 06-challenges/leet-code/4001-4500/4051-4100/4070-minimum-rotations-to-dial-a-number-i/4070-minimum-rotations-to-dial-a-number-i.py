# https://leetcode.com/problems/minimum-rotations-to-dial-a-number-i/

class Solution:
    def minRotations(self, s: str) -> int:
        pos = 0
        total = 0
        for ch in s:
            digit = int(ch)
            diff = abs(digit - pos)
            total += min(diff, 10 - diff)
            pos = digit
        return total
