# https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/

class Solution:
    def minimumFlips(self, n: int) -> int:
        s = bin(n)[2:]
        length = len(s)
        flips = 0
        for i in range(length // 2):
            if s[i] != s[length - 1 - i]:
                flips += 2  # both positions of a mismatched pair must be flipped
        return flips
