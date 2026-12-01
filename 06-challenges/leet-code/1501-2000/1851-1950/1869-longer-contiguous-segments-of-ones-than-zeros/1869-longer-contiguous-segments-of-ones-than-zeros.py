# https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/

class Solution:
    def checkZeroOnes(self, s: str) -> bool:
        max_ones = max_zeros = 0
        cur = 1
        for i in range(1, len(s)):
            if s[i] == s[i - 1]:
                cur += 1
            else:
                cur = 1
            if s[i] == '1':
                max_ones = max(max_ones, cur)
            else:
                max_zeros = max(max_zeros, cur)
        if s:
            if s[0] == '1':
                max_ones = max(max_ones, 1)
            else:
                max_zeros = max(max_zeros, 1)
        return max_ones > max_zeros
