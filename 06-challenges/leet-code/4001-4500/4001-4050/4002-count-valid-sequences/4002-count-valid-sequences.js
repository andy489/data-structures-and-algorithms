// https://leetcode.com/problems/count-valid-sequences/

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var countValidSequences = function(n, k) {
    const MOD = 1000000007n;
    const fact = new Array(n + 1);
    const invFact = new Array(n + 1);
    fact[0] = 1n;
    for (let i = 1; i <= n; i++) {
        fact[i] = fact[i - 1] * BigInt(i) % MOD;
    }

    const power = (base, exp) => {
        let result = 1n;
        base %= MOD;
        while (exp > 0n) {
            if (exp & 1n) {
                result = result * base % MOD;
            }
            base = base * base % MOD;
            exp >>= 1n;
        }
        return result;
    };

    invFact[n] = power(fact[n], MOD - 2n);
    for (let i = n; i >= 1; i--) {
        invFact[i - 1] = invFact[i] * BigInt(i) % MOD;
    }

    const comb = (a, b) => {
        if (b < 0 || b > a) {
            return 0n;
        }
        return fact[a] * invFact[b] % MOD * invFact[a - b] % MOD;
    };

    const total = comb(n - 1, k - 1);
    let allOdd = 0n;
    if ((n - k) % 2 === 0) {
        allOdd = comb((n - k) / 2 + k - 1, k - 1);
    }
    return Number((total - allOdd + MOD) % MOD);
};
