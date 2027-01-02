// https://leetcode.com/problems/count-valid-k-distance-strings/

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var countValidStrings = function(n, k) {
    const MOD = 1000000007n;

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

    const q = Math.floor(n / k);
    const r = n % k;
    const longChain = 26n * power(25n, BigInt(q)) % MOD; // chain of length q + 1
    const shortChain = 26n * power(25n, BigInt(q - 1)) % MOD; // chain of length q
    const ans = power(longChain, BigInt(r)) * power(shortChain, BigInt(k - r)) % MOD;
    return Number(ans);
};
