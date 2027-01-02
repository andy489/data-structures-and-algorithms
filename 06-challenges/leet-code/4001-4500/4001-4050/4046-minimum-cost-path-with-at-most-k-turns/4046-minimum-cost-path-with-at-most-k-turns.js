// https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var minCost = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const INF = Number.MAX_SAFE_INTEGER;
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];
    const layer = () => Array.from({length: 4}, () => Array.from({length: m}, () => new Array(n).fill(INF)));
    // dp[d][r][c]: min cost of a path ending at (r, c) whose last move has direction d, using at most t turns
    let prev = layer();
    let cur = layer();
    for (let t = 0; t <= k; t++) {
        for (let d = 0; d < 4; d++) {
            // scan so that the cell behind (r, c) in direction d is processed before (r, c)
            for (let ri = 0; ri < m; ri++) {
                const r = dr[d] < 0 ? m - 1 - ri : ri;
                for (let ci = 0; ci < n; ci++) {
                    const c = dc[d] < 0 ? n - 1 - ci : ci;
                    let best = INF;
                    if (r === 0 && c === 0) {
                        best = 0; // the path starts here, the first move is free
                    }
                    const pr = r - dr[d]; // the cell we came from
                    const pc = c - dc[d];
                    if (pr >= 0 && pr < m && pc >= 0 && pc < n) {
                        best = Math.min(best, cur[d][pr][pc]); // keep going straight
                        if (t > 0) {
                            for (let e = 0; e < 4; e++) {
                                if (e !== d) {
                                    best = Math.min(best, prev[e][pr][pc]); // turn while leaving (pr, pc), one more turn used
                                }
                            }
                        }
                    }
                    cur[d][r][c] = best >= INF ? INF : best + grid[r][c];
                }
            }
        }
        [prev, cur] = [cur, prev];
    }
    let answer = INF;
    for (let d = 0; d < 4; d++) {
        answer = Math.min(answer, prev[d][m - 1][n - 1]);
    }
    return answer >= INF ? -1 : answer;
};
