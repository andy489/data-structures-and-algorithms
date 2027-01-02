# https://leetcode.com/problems/total-appeal-of-a-string/

# Solution: Count Each Character's Contribution — O(n) time, O(1) space
class Solution:
    def appealSum(self, s: str) -> int:
        n = len(s)
        last = [-1] * 26
        total = 0
        for i, ch in enumerate(s):
            c = ord(ch) - ord('a')
            total += (i - last[c]) * (n - i)
            last[c] = i
        return total
