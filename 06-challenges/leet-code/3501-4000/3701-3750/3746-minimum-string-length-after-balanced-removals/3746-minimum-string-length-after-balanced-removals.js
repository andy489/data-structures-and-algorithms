// https://leetcode.com/problems/minimum-string-length-after-balanced-removals/

/**
 * @param {string} s
 * @return {number}
 */
var minLengthAfterRemovals = function(s) {
    const n = s.length;
    let countA = 0;
    for (let i = 0; i < n; i++) {
        if (s[i] === 'a') {
            countA++;
        }
    }
    return Math.abs(2 * countA - n); // |countA - countB|
};
