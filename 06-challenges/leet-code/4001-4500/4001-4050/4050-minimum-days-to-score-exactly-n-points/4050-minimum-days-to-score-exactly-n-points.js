// https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/

/**
 * @param {number} n
 * @return {number}
 */
var minDays = function(n) {
    const INF = 1e9;
    // dp[s]: min days to score exactly s when every streak of length k costs k + 1 days (k earning days + 1 skip)
    const dp = new Array(n + 1).fill(INF);
    dp[0] = 0;
    for (let s = 1; s <= n; s++) {
        for (let k = 1; k * (k + 1) / 2 <= s; k++) {
            dp[s] = Math.min(dp[s], dp[s - k * (k + 1) / 2] + k + 1);
        }
    }
    return dp[n] - 1; // no skip is needed after the last streak
};
