// https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/

/**
 * @param {number} bottom
 * @param {number} top
 * @param {number[]} special
 * @return {number}
 */
var maxConsecutive = function(bottom, top, special) {
    special.sort((a, b) => a - b);
    const n = special.length;
    let best = Math.max(special[0] - bottom, top - special[n - 1]);
    for (let i = 1; i < n; i++) {
        best = Math.max(best, special[i] - special[i - 1] - 1);
    }
    return best;
};
