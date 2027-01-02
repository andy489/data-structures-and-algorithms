// https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/

/**
 * @param {number[]} candidates
 * @return {number}
 */
var largestCombination = function(candidates) {
    const bitCount = new Array(24).fill(0); // candidates[i] <= 10^7 < 2^24
    for (const candidate of candidates) {
        for (let b = 0; b < 24; b++) {
            if (((candidate >> b) & 1) === 1) {
                bitCount[b]++;
            }
        }
    }
    return Math.max(...bitCount);
};
