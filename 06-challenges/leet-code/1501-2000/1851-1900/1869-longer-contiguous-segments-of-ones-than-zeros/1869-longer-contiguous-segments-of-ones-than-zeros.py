# https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/

# Solution: Linear Scan — O(n) time, O(1) space
class Solution:
    def checkZeroOnes(self, s: str) -> bool:
        max1 = max0 = 0
        cur = 1
        for i in range(len(s)):
            if i > 0 and s[i] == s[i - 1]:
                cur += 1
            else:
                cur = 1
            if s[i] == '1':
                max1 = max(max1, cur)
            else:
                max0 = max(max0, cur)
        return max1 > max0
