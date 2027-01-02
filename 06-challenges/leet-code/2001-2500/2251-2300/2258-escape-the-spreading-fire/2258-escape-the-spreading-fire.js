// https://leetcode.com/problems/escape-the-spreading-fire/

const INF = Number.MAX_SAFE_INTEGER;
const DIRS = [1, 0, -1, 0, 1];

// BFS over non-wall cells from the given sources (flat indices); INF for unreached cells
function bfs(grid, m, n, sources) {
    const time = new Array(m * n).fill(INF);
    const queue = new Int32Array(m * n);
    let head = 0;
    let tail = 0;
    for (const source of sources) {
        time[source] = 0;
        queue[tail++] = source;
    }
    while (head < tail) {
        const cur = queue[head++];
        const r = Math.floor(cur / n);
        const c = cur % n;
        for (let k = 0; k < 4; k++) {
            const nr = r + DIRS[k];
            const nc = c + DIRS[k + 1];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] === 2) {
                continue;
            }
            const next = nr * n + nc;
            if (time[next] === INF) {
                time[next] = time[cur] + 1;
                queue[tail++] = next;
            }
        }
    }
    return time;
}

function fireCells(grid, m, n) {
    const cells = [];
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                cells.push(r * n + c);
            }
        }
    }
    return cells;
}

// can we reach the safehouse if we stay 'wait' minutes at the start first?
function canReach(grid, m, n, fireTime, wait) {
    if (fireTime[0] <= wait) {
        return false;
    }
    const dest = m * n - 1;
    const dist = new Int32Array(m * n).fill(-1);
    const queue = new Int32Array(m * n);
    let head = 0;
    let tail = 0;
    dist[0] = 0;
    queue[tail++] = 0;
    while (head < tail) {
        const cur = queue[head++];
        if (cur === dest) {
            return true;
        }
        const r = Math.floor(cur / n);
        const c = cur % n;
        for (let k = 0; k < 4; k++) {
            const nr = r + DIRS[k];
            const nc = c + DIRS[k + 1];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] === 2) {
                continue;
            }
            const next = nr * n + nc;
            if (dist[next] !== -1) {
                continue;
            }
            const arrival = wait + dist[cur] + 1;
            const safe = next === dest ? arrival <= fireTime[next] : arrival < fireTime[next];
            if (safe) {
                dist[next] = dist[cur] + 1;
                queue[tail++] = next;
            }
        }
    }
    return false;
}

// Solution: Fire BFS + Binary Search on the Waiting Time — O(m * n * log(m * n)) time, O(m * n) space
/**
 * @param {number[][]} grid
 * @return {number}
 */
var maximumMinutes = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const fireTime = bfs(grid, m, n, fireCells(grid, m, n));

    const limit = m * n;
    if (canReach(grid, m, n, fireTime, limit)) {
        return 1000000000;
    }
    if (!canReach(grid, m, n, fireTime, 0)) {
        return -1;
    }
    let lo = 0;     // canReach(lo) is true
    let hi = limit; // canReach(hi) is false
    while (hi - lo > 1) {
        const mid = (lo + hi) >>> 1;
        if (canReach(grid, m, n, fireTime, mid)) {
            lo = mid;
        } else {
            hi = mid;
        }
    }
    return lo;
};

// Solution 2: Two BFS + Slack Analysis at the Safehouse — O(m * n) time, O(m * n) space
var maximumMinutes2 = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const fire = bfs(grid, m, n, fireCells(grid, m, n));
    const person = bfs(grid, m, n, [0]);

    const dest = m * n - 1;
    if (person[dest] === INF) {
        return -1;
    }
    if (fire[dest] === INF) {
        return 1000000000;
    }
    const d = fire[dest] - person[dest];
    if (d < 0) {
        return -1;
    }
    // the two neighbours of the safehouse that lie on a shortest path
    for (const nb of [dest - 1, dest - n]) {
        if (person[nb] === person[dest] - 1 && fire[nb] - person[nb] > d) {
            return d;
        }
    }
    return d - 1;
};
