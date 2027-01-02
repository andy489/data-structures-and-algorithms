# https://leetcode.com/problems/count-good-strings/

class Solution:
    def countGoodStrings(self, n: int) -> int:
        mod = 10 ** 9 + 7

        # (a, b) = (F(k), F(k+1)), starting at k = 0
        a, b = 0, 1
        for bit in range(n.bit_length() - 1, -1, -1):
            c = a * ((2 * b - a) % mod) % mod  # F(2k)
            d = (a * a + b * b) % mod          # F(2k + 1)
            if (n >> bit) & 1:
                a, b = d, (c + d) % mod
            else:
                a, b = c, d

        return 2 * a % mod
