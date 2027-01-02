# https://leetcode.com/problems/count-valid-k-distance-strings/

class Solution:
    def countValidStrings(self, n: int, k: int) -> int:
        MOD = 10 ** 9 + 7
        q, r = divmod(n, k)
        long_chain = 26 * pow(25, q, MOD) % MOD  # chain of length q + 1
        short_chain = 26 * pow(25, q - 1, MOD) % MOD  # chain of length q
        return pow(long_chain, r, MOD) * pow(short_chain, k - r, MOD) % MOD
