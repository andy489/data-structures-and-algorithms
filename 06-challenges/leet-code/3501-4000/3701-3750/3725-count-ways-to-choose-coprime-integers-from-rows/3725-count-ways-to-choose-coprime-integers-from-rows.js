// https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/

/**
 * @param {number[][]} mat
 * @return {number}
 */
var countCoprime = function(mat) {
    const MOD = 1000000007;
    const MAX = 150;
    const mobius = new Array(MAX + 1).fill(0);
    mobius[1] = 1;
    for (let i = 1; i <= MAX; i++) {
        for (let j = 2 * i; j <= MAX; j += i) {
            mobius[j] -= mobius[i];
        }
    }
    let answer = 0;
    for (let d = 1; d <= MAX; d++) {
        if (mobius[d] === 0) {
            continue;
        }
        let ways = 1; // ways to pick one multiple of d from every row
        for (const row of mat) {
            let multiples = 0;
            for (const x of row) {
                if (x % d === 0) {
                    multiples++;
                }
            }
            ways = ways * multiples % MOD;
            if (ways === 0) {
                break;
            }
        }
        answer += mobius[d] * ways;
    }
    return ((answer % MOD) + MOD) % MOD;
};
