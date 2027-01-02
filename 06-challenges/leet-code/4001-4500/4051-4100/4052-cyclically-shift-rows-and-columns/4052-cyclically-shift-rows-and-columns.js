// https://leetcode.com/problems/cyclically-shift-rows-and-columns/

/**
 * @param {number} n
 * @param {number[][]} grid
 * @param {number[]} rowShift
 * @param {number[]} colShift
 * @return {number[][]}
 */
var cyclicShift = function (n, grid, rowShift, colShift) {
    const shiftedRows = Array.from({length: n}, () => new Array(n).fill(0));
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            shiftedRows[i][(j - rowShift[i] + n) % n] = grid[i][j];
        }
    }

    const result = Array.from({length: n}, () => new Array(n).fill(0));
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            result[(i - colShift[j] + n) % n][j] = shiftedRows[i][j];
        }
    }

    return result;
};
