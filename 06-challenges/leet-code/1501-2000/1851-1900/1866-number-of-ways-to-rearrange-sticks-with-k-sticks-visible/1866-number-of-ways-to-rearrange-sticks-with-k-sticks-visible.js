// https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/

var rearrangeSticks = function(n, k) {
    const MOD = 1_000_000_007n;
    const dp = Array.from({length: n + 1}, () => new Array(k + 1).fill(0n));
    dp[0][0] = 1n;
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= Math.min(i, k); j++) {
            dp[i][j] = (dp[i - 1][j - 1] + BigInt(i - 1) * dp[i - 1][j]) % MOD;
        }
    }
    return Number(dp[n][k]);
};
