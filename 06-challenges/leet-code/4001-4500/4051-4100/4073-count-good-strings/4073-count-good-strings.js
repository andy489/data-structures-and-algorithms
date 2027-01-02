// https://leetcode.com/problems/count-good-strings/

/**
 * @param {number} n
 * @return {number}
 */
var countGoodStrings = function (n) {
    const mod = 1000000007n;
    const big = BigInt(n);

    // (a, b) = (F(k), F(k+1)), starting at k = 0
    let a = 0n;
    let b = 1n;
    for (let bit = big.toString(2).length - 1; bit >= 0; bit--) {
        const c = (a * (((2n * b - a) % mod + mod) % mod)) % mod; // F(2k)
        const d = (a * a + b * b) % mod;                          // F(2k + 1)
        if ((big >> BigInt(bit)) & 1n) {
            a = d;
            b = (c + d) % mod;
        } else {
            a = c;
            b = d;
        }
    }

    return Number((2n * a) % mod);
};
