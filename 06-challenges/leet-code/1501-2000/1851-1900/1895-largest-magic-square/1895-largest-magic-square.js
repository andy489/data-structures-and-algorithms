// https://leetcode.com/problems/largest-magic-square/

// Solution: Prefix Sums — O(m*n*min(m,n)) time, O(m*n) space
var largestMagicSquare = function(grid) {
    const m = grid.length, n = grid[0].length;

    const rowPre = Array.from({length: m}, () => new Array(n + 1).fill(0));
    const colPre = Array.from({length: m + 1}, () => new Array(n).fill(0));

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            rowPre[i][j + 1] = rowPre[i][j] + grid[i][j];
            colPre[i + 1][j] = colPre[i][j] + grid[i][j];
        }
    }

    function isMagic(r, c, k) {
        const target = rowPre[r][c + k] - rowPre[r][c];

        for (let i = r; i < r + k; i++) {
            if (rowPre[i][c + k] - rowPre[i][c] !== target) return false;
        }

        for (let j = c; j < c + k; j++) {
            if (colPre[r + k][j] - colPre[r][j] !== target) return false;
        }

        let diagMain = 0;
        for (let d = 0; d < k; d++) {
            diagMain += grid[r + d][c + d];
        }
        if (diagMain !== target) return false;

        let diagAnti = 0;
        for (let d = 0; d < k; d++) {
            diagAnti += grid[r + d][c + k - 1 - d];
        }
        return diagAnti === target;
    }

    let best = 1;
    for (let k = Math.min(m, n); k >= 2; k--) {
        if (k <= best) break;
        for (let r = 0; r + k <= m; r++) {
            for (let c = 0; c + k <= n; c++) {
                if (isMagic(r, c, k)) {
                    best = k;
                }
            }
        }
    }

    return best;
};
