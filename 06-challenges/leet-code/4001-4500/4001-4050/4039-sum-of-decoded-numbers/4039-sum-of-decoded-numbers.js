// https://leetcode.com/problems/sum-of-decoded-numbers/

/**
 * @param {number[]} nums
 * @return {number}
 */
var sumDecoded = function(nums) {
    const MOD = 1000000007n;

    const power = (base, exp) => {
        let result = 1n;
        while (exp > 0n) {
            if ((exp & 1n) === 1n) {
                result = result * base % MOD;
            }
            base = base * base % MOD;
            exp >>= 1n;
        }
        return result;
    };

    let total = 0n;
    for (const num of nums) {
        const s = String(num);
        const width = s.charCodeAt(s.length - 1) - 48;
        const d = s.slice(0, s.length - 1);
        const x = BigInt(d.slice(0, width));
        const y = BigInt(d.slice(width));
        total = (total + power(x % MOD, y)) % MOD;
    }
    return Number(total);
};
