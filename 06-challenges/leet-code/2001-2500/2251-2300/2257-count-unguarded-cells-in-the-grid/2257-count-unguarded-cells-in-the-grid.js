// https://leetcode.com/problems/count-unguarded-cells-in-the-grid/

const FREE = 0;
const GUARD = 1;
const WALL = 2;
const GUARDED = 3;

// walks 'len' cells from index 'start' with the given 'step', marking cells seen by a guard
function sweep(state, start, step, len) {
    let seen = false;
    let idx = start;
    for (let k = 0; k < len; k++) {
        if (state[idx] === GUARD) {
            seen = true;
        } else if (state[idx] === WALL) {
            seen = false;
        } else if (seen) {
            state[idx] = GUARDED;
        }
        idx += step;
    }
}

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} guards
 * @param {number[][]} walls
 * @return {number}
 */
var countUnguarded = function(m, n, guards, walls) {
    const state = new Uint8Array(m * n);
    for (const [r, c] of guards) {
        state[r * n + c] = GUARD;
    }
    for (const [r, c] of walls) {
        state[r * n + c] = WALL;
    }

    for (let r = 0; r < m; r++) {
        sweep(state, r * n, 1, n);              // left to right
        sweep(state, r * n + n - 1, -1, n);     // right to left
    }
    for (let c = 0; c < n; c++) {
        sweep(state, c, n, m);                  // top to bottom
        sweep(state, (m - 1) * n + c, -n, m);   // bottom to top
    }

    let unguarded = 0;
    for (let i = 0; i < state.length; i++) {
        if (state[i] === FREE) {
            unguarded++;
        }
    }
    return unguarded;
};
