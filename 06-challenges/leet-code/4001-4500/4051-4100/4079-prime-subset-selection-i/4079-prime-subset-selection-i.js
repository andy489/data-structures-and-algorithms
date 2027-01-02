// https://leetcode.com/problems/prime-subset-selection-i/

/**
 * @param {number} n
 * @param {number} s
 * @return {number[]}
 */
var maxPrimes = function (n, s) {
    const composite = new Uint8Array(n + 1);
    const chosen = [];
    let sum = 0;
    for (let i = 2; i <= n; i++) {
        if (composite[i]) {
            continue;
        }
        if (sum + i > s) {
            break;
        }
        sum += i;
        chosen.push(i);
        for (let j = i * i; j <= n; j += i) {
            composite[j] = 1;
        }
    }
    return chosen;
};
