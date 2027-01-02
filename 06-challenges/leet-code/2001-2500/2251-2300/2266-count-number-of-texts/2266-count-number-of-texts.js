// https://leetcode.com/problems/count-number-of-texts/

/**
 * @param {string} pressedKeys
 * @return {number}
 */
var countTexts = function(pressedKeys) {
    const MOD = 1000000007;
    const n = pressedKeys.length;
    const dp = new Array(n + 1).fill(0);
    dp[0] = 1;
    for (let i = 1; i <= n; i++) {
        const c = pressedKeys[i - 1];
        const limit = (c === '7' || c === '9') ? 4 : 3;
        for (let k = 1; k <= limit && i - k >= 0; k++) {
            if (pressedKeys[i - k] !== c) {
                break;
            }
            dp[i] = (dp[i] + dp[i - k]) % MOD;
        }
    }
    return dp[n];
};
