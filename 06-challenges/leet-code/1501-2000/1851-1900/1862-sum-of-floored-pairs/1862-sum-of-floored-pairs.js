// https://leetcode.com/problems/sum-of-floored-pairs/

var sumOfFlooredPairs = function(nums) {
    const MOD = 1_000_000_007n;
    let max = 0;
    for (const x of nums) {
        if (x > max) max = x;
    }

    const freq = new Array(max + 1).fill(0n);
    for (const x of nums) {
        freq[x]++;
    }

    const prefix = new Array(max + 2).fill(0n);
    for (let i = 1; i <= max; i++) {
        prefix[i] = prefix[i - 1] + freq[i];
    }

    let ans = 0n;
    for (let v = 1; v <= max; v++) {
        if (freq[v] === 0n) continue;
        for (let k = 1; k * v <= max; k++) {
            const lo = k * v;
            const hi = Math.min((k + 1) * v - 1, max);
            const countInRange = prefix[hi] - prefix[lo - 1];
            ans = (ans + freq[v] * BigInt(k) % MOD * countInRange) % MOD;
        }
    }

    return Number(ans);
};
