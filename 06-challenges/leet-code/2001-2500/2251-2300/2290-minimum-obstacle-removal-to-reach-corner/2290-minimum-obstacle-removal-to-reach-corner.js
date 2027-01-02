// https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/

/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumObstacles = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const dist = new Array(m * n).fill(Infinity);
    dist[0] = 0;
    // array-backed deque with room on both sides: each cell is pushed at most twice
    const size = 4 * m * n + 8;
    const buffer = new Int32Array(size);
    let head = Math.floor(size / 2);
    let tail = head; // elements live in [head, tail)
    buffer[tail++] = 0;
    const dr = [1, -1, 0, 0];
    const dc = [0, 0, 1, -1];
    while (head < tail) {
        const cell = buffer[head++];
        const r = Math.floor(cell / n);
        const c = cell % n;
        for (let d = 0; d < 4; d++) {
            const nr = r + dr[d];
            const nc = c + dc[d];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) {
                continue;
            }
            const next = nr * n + nc;
            const nd = dist[cell] + grid[nr][nc];
            if (nd < dist[next]) {
                dist[next] = nd;
                if (grid[nr][nc] === 0) {
                    buffer[--head] = next;
                } else {
                    buffer[tail++] = next;
                }
            }
        }
    }
    return dist[m * n - 1];
};
