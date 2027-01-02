# https://leetcode.com/problems/check-ascii-palindromic/

class Solution:
    def isPalindromic(self, s: str) -> bool:
        bits = "".join(format(ord(c), "08b") for c in s)
        lo = 0
        hi = len(bits) - 1
        while lo < hi:
            if bits[lo] != bits[hi]:
                return False
            lo += 1
            hi -= 1
        return True
