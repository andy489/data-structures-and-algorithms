// https://leetcode.com/problems/count-valid-sequences/

// Solution: Complement Counting with Binomials — O(n) time, O(n) space
public class Solution {
    private const long MOD = 1_000_000_007L;

    public int CountValidSequences(int n, int k) {
        long[] fact = new long[n + 1];
        long[] invFact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) {
            fact[i] = fact[i - 1] * i % MOD;
        }
        invFact[n] = Power(fact[n], MOD - 2);
        for (int i = n; i >= 1; i--) {
            invFact[i - 1] = invFact[i] * i % MOD;
        }

        long total = Comb(n - 1, k - 1, fact, invFact);
        long allOdd = 0;
        if ((n - k) % 2 == 0) {
            allOdd = Comb((n - k) / 2 + k - 1, k - 1, fact, invFact);
        }
        return (int)((total - allOdd + MOD) % MOD);
    }

    private long Comb(int a, int b, long[] fact, long[] invFact) {
        if (b < 0 || b > a) {
            return 0;
        }
        return fact[a] * invFact[b] % MOD * invFact[a - b] % MOD;
    }

    private long Power(long baseVal, long exp) {
        long result = 1;
        baseVal %= MOD;
        while (exp > 0) {
            if ((exp & 1) == 1) {
                result = result * baseVal % MOD;
            }
            baseVal = baseVal * baseVal % MOD;
            exp >>= 1;
        }
        return result;
    }
}
