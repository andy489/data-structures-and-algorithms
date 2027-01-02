// https://leetcode.com/problems/prime-subset-selection-ii/

/**
 * @param {number} n
 * @param {number} s
 * @return {number[]}
 */
var maxPrimeSubset = function (n, s) {
    const primes = [];
    for (let i = 2; i <= n; i++) {
        let isPrime = true;
        for (let d = 2; d * d <= i; d++) {
            if (i % d === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) {
            primes.push(i);
        }
    }

    const m = primes.length;
    const inf = 1e9;
    const minCount = [];
    for (let i = 0; i <= m; i++) {
        minCount.push(new Array(s + 1).fill(inf));
    }
    minCount[m][0] = 0;
    for (let i = m - 1; i >= 0; i--) {
        const p = primes[i];
        for (let t = 0; t <= s; t++) {
            minCount[i][t] = minCount[i + 1][t];
            if (t >= p) {
                minCount[i][t] = Math.min(minCount[i][t], minCount[i + 1][t - p] + 1);
            }
        }
    }

    let best = 0;
    for (let t = s; t >= 1; t--) {
        if (minCount[0][t] < inf) {
            best = t;
            break;
        }
    }
    if (best === 0) {
        return [];
    }

    const chosen = [];
    let t = best;
    for (let i = 0; i < m; i++) {
        const p = primes[i];
        if (t >= p && minCount[i + 1][t - p] + 1 === minCount[i][t]) {
            chosen.push(p);
            t -= p;
        }
    }
    return chosen;
};
