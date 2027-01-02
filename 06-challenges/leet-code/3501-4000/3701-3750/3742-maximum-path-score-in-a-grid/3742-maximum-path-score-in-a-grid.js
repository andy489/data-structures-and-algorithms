// https://leetcode.com/problems/maximum-path-score-in-a-grid/

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var maxPathScore = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const maxCost = Math.min(k, m + n - 2); // a path has at most m + n - 1 cells, the first is free
    // dp[j][c] = best score at the current row's column j with total cost exactly c, -1 if unreachable
    const dp = [];
    for (let j = 0; j < n; j++) {
        dp.push(new Int32Array(maxCost + 1).fill(-1));
    }
    dp[0][0] = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (i === 0 && j === 0) {
                continue;
            }
            const score = grid[i][j];
            const cost = score === 0 ? 0 : 1;
            for (let c = maxCost; c >= 0; c--) {
                if (c < cost) {
                    dp[j][c] = -1;
                    continue;
                }
                let best = dp[j][c - cost]; // from above (previous row value, not yet overwritten)
                if (j > 0) {
                    best = Math.max(best, dp[j - 1][c - cost]); // from the left (already updated)
                }
                dp[j][c] = best < 0 ? -1 : best + score;
            }
        }
    }
    let ans = -1;
    for (let c = 0; c <= maxCost; c++) {
        ans = Math.max(ans, dp[n - 1][c]);
    }
    return ans;
};
