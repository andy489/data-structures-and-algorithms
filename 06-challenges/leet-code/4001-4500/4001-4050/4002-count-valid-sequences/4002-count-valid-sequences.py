# https://leetcode.com/problems/count-valid-sequences/

class Solution:
    def countValidSequences(self, n: int, k: int) -> int:
        MOD = 10**9 + 7
        fact = [1] * (n + 1)
        for i in range(1, n + 1):
            fact[i] = fact[i - 1] * i % MOD
        invFact = [1] * (n + 1)
        invFact[n] = pow(fact[n], MOD - 2, MOD)
        for i in range(n, 0, -1):
            invFact[i - 1] = invFact[i] * i % MOD

        def comb(a: int, b: int) -> int:
            if b < 0 or b > a:
                return 0
            return fact[a] * invFact[b] % MOD * invFact[a - b] % MOD

        total = comb(n - 1, k - 1)
        allOdd = comb((n - k) // 2 + k - 1, k - 1) if (n - k) % 2 == 0 else 0
        return (total - allOdd) % MOD
