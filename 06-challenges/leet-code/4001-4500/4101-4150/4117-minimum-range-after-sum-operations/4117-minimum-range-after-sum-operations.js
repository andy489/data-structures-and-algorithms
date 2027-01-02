// https://leetcode.com/problems/minimum-range-after-sum-operations/

/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var minRange = function(a, b, c) {
    const x = Math.min(a, b, c);
    const z = Math.max(a, b, c);
    const y = a + b + c - x - z;
    return Math.min(z - x, y);
};
