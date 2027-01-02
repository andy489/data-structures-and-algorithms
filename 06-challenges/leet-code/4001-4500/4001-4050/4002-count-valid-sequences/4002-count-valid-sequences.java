// https://leetcode.com/problems/count-valid-sequences/

// Solution: Complement Counting with Binomials — O(n) time, O(n) space
class Solution {
    private static final long MOD = 1_000_000_007L;

    public int countValidSequences(int n, int k) {
        long[] fact = new long[n + 1];
        long[] invFact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) {
            fact[i] = fact[i - 1] * i % MOD;
        }
        invFact[n] = power(fact[n], MOD - 2);
        for (int i = n; i >= 1; i--) {
            invFact[i - 1] = invFact[i] * i % MOD;
        }

        long total = comb(n - 1, k - 1, fact, invFact);
        long allOdd = 0;
        if ((n - k) % 2 == 0) {
            allOdd = comb((n - k) / 2 + k - 1, k - 1, fact, invFact);
        }
        return (int) ((total - allOdd + MOD) % MOD);
    }

    private long comb(int a, int b, long[] fact, long[] invFact) {
        if (b < 0 || b > a) {
            return 0;
        }
        return fact[a] * invFact[b] % MOD * invFact[a - b] % MOD;
    }

    private long power(long base, long exp) {
        long result = 1;
        base %= MOD;
        while (exp > 0) {
            if ((exp & 1) == 1) {
                result = result * base % MOD;
            }
            base = base * base % MOD;
            exp >>= 1;
        }
        return result;
    }
}
