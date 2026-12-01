// https://leetcode.com/problems/sum-of-floored-pairs/

var sumOfFlooredPairs = function(nums) {
    const MOD = 1_000_000_007n;
    let M = 0;
    for (const v of nums) {
        if (v > M) M = v;
    }
    const freq = new Array(M + 1).fill(0n);
    for (const v of nums) {
        freq[v]++;
    }
    const prefix = new Array(M + 2).fill(0n);
    for (let v = 1; v <= M; v++) {
        prefix[v] = prefix[v - 1] + freq[v];
    }
    let ans = 0n;
    for (let d = 1; d <= M; d++) {
        if (freq[d] === 0n) continue;
        for (let k = 1; k * d <= M; k++) {
            const lo = k * d;
            const hi = Math.min((k + 1) * d - 1, M);
            const count = prefix[hi] - prefix[lo - 1];
            ans = (ans + BigInt(k) * count % MOD * freq[d]) % MOD;
        }
    }
    return Number(ans);
};
