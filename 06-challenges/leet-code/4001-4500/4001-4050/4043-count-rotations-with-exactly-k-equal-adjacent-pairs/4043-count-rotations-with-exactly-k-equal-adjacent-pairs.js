// https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countRotations = function(s, k) {
    const n = s.length;
    let cyclicPairs = 0; // equal adjacent pairs of the circular string, including (s[n-1], s[0])
    for (let i = 0; i < n; i++) {
        if (s[i] === s[(i + 1) % n]) {
            cyclicPairs++;
        }
    }
    let result = 0;
    for (let r = 0; r < n; r++) {
        // the rotation starting at r cuts the circle between s[r-1] and s[r]
        const cutPair = s[(r + n - 1) % n] === s[r] ? 1 : 0;
        if (cyclicPairs - cutPair === k) {
            result++;
        }
    }
    return result;
};
