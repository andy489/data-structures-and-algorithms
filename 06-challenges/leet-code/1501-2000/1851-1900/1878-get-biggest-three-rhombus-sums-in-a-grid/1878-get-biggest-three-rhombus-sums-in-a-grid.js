// https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/

var getBiggestThree = function(grid) {
    const m = grid.length, n = grid[0].length;
    // 1-indexed prefix sums along down-right (dr) and down-left (dl) diagonals
    const dr = Array.from({length: m + 2}, () => new Array(n + 2).fill(0));
    const dl = Array.from({length: m + 2}, () => new Array(n + 2).fill(0));
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            dr[i][j] = dr[i - 1][j - 1] + grid[i - 1][j - 1];
            dl[i][j] = dl[i - 1][j + 1] + grid[i - 1][j - 1];
        }
    }

    const topSet = new Set();
    const add = (val) => topSet.add(val);

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            add(grid[i - 1][j - 1]);
            for (let r = 1; r < Math.min(m, n); r++) {
                const ti = i - r, bi = i + r, lj = j - r, rj = j + r;
                if (ti < 1 || bi > m || lj < 1 || rj > n) break;
                const topRight = dr[i][rj]  - dr[ti - 1][j - 1];
                const botRight = dl[bi][j]  - dl[i - 1][rj + 1];
                const botLeft  = dr[bi][j]  - dr[i - 1][lj - 1];
                const topLeft  = dl[i][lj]  - dl[ti - 1][j + 1];
                const total = topRight + botRight + botLeft + topLeft
                    - grid[ti - 1][j - 1] - grid[i - 1][rj - 1]
                    - grid[bi - 1][j - 1] - grid[i - 1][lj - 1];
                add(total);
            }
        }
    }

    return [...topSet].sort((a, b) => b - a).slice(0, 3);
};
