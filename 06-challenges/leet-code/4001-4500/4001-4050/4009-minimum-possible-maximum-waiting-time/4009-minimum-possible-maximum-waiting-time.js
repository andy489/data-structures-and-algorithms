// https://leetcode.com/problems/minimum-possible-maximum-waiting-time/

/**
 * @param {number[]} demand
 * @param {number[]} fuel
 * @return {number}
 */
var minMaxWaitingTime = function(demand, fuel) {
    const n = demand.length;
    const base = 10000; // value = served * base + (base - 1 - maxWait), larger is better
    const side = 21; // relative free times are in [0, 20]
    const prefix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + demand[i];
    }
    const strideUsed = side * side;
    const strideCar = (fuel[0] + 1) * strideUsed;
    const dp = new Int32Array((n + 1) * strideCar).fill(base - 1);
    for (let i = n - 1; i >= 0; i--) {
        const d = demand[i];
        const lo = Math.max(0, prefix[i] - fuel[1]);
        const hi = Math.min(fuel[0], prefix[i]);
        for (let used0 = lo; used0 <= hi; used0++) {
            const used1 = prefix[i] - used0;
            for (let a = 0; a < side; a++) {
                for (let b = 0; b < side; b++) {
                    let best = base - 1; // nobody can be served
                    if (used0 + d <= fuel[0]) {
                        const child = dp[(i + 1) * strideCar + (used0 + d) * strideUsed + d * side + Math.max(0, b - a)];
                        const served = Math.floor(child / base) + 1;
                        const maxWait = Math.max(a, base - 1 - child % base);
                        best = Math.max(best, served * base + (base - 1 - maxWait));
                    }
                    if (used1 + d <= fuel[1]) {
                        const child = dp[(i + 1) * strideCar + used0 * strideUsed + Math.max(0, a - b) * side + d];
                        const served = Math.floor(child / base) + 1;
                        const maxWait = Math.max(b, base - 1 - child % base);
                        best = Math.max(best, served * base + (base - 1 - maxWait));
                    }
                    dp[i * strideCar + used0 * strideUsed + a * side + b] = best;
                }
            }
        }
    }
    const answer = dp[0];
    if (Math.floor(answer / base) === 0) {
        return -1;
    }
    return base - 1 - answer % base;
};
