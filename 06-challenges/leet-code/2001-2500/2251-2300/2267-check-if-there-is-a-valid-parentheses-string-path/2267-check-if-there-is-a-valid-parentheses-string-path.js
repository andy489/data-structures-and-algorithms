// https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/

/**
 * @param {character[][]} grid
 * @return {boolean}
 */
var hasValidPath = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const limit = m + n;
    // reachable[j][b]: some path reaches column j of the current row with balance b
    const reachable = Array.from({ length: n }, () => new Array(limit + 1).fill(false));
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            const incoming = new Array(limit + 1).fill(false);
            if (i === 0 && j === 0) {
                incoming[0] = true;
            } else {
                for (let b = 0; b <= limit; b++) {
                    const fromTop = i > 0 && reachable[j][b];
                    const fromLeft = j > 0 && reachable[j - 1][b];
                    incoming[b] = fromTop || fromLeft;
                }
            }
            const delta = grid[i][j] === '(' ? 1 : -1;
            const next = new Array(limit + 1).fill(false);
            for (let b = 0; b <= limit; b++) {
                const nb = b + delta;
                if (incoming[b] && nb >= 0 && nb <= limit) {
                    next[nb] = true;
                }
            }
            reachable[j] = next;
        }
    }
    return reachable[n - 1][0];
};
