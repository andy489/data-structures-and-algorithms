// https://leetcode.com/problems/minimum-steps-to-target-cell/

/**
 * @param {number[][]} grid
 * @param {number[]} target
 * @return {number}
 */
var minStepsToTarget = function(grid, target) {
    const m = grid.length;
    const n = grid[0].length;
    // bit 0 = Up, bit 1 = Right, bit 2 = Down, bit 3 = Left
    const dr = [-1, 0, 1, 0];
    const dc = [0, 1, 0, -1];
    const dist = new Array(m * n).fill(-1);
    const queue = [];
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const mask = grid[r][c];
            const entrance = (r === 0 && (mask & 1) !== 0)
                || (c === n - 1 && (mask & 2) !== 0)
                || (r === m - 1 && (mask & 4) !== 0)
                || (c === 0 && (mask & 8) !== 0);
            if (entrance) {
                dist[r * n + c] = 1;
                queue.push(r * n + c);
            }
        }
    }
    for (let head = 0; head < queue.length; head++) {
        const cur = queue[head];
        const r = Math.floor(cur / n);
        const c = cur % n;
        for (let d = 0; d < 4; d++) {
            if (((grid[r][c] >> d) & 1) === 0) {
                continue;
            }
            const nr = r + dr[d];
            const nc = c + dc[d];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || dist[nr * n + nc] !== -1) {
                continue;
            }
            dist[nr * n + nc] = dist[cur] + 1;
            queue.push(nr * n + nc);
        }
    }
    return dist[target[0] * n + target[1]];
};
