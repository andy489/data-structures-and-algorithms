// https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/

/**
 * @param {character[][]} grid
 * @return {number[]}
 */
var lastVisitedCell = function (grid) {
    const m = grid.length;
    const n = grid[0].length;
    const seen = Array.from({length: m}, () => new Uint8Array(n));
    const step = {L: [0, -1], R: [0, 1], U: [-1, 0], D: [1, 0]};

    let r = 0;
    let c = 0;
    seen[r][c] = 1;
    while (true) {
        const [dr, dc] = step[grid[r][c]];
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr][nc]) {
            return [r, c];
        }
        r = nr;
        c = nc;
        seen[r][c] = 1;
    }
};
