// https://leetcode.com/problems/minimum-rotations-to-dial-a-number-i/

/**
 * @param {string} s
 * @return {number}
 */
var minRotations = function (s) {
    let pos = 0;
    let total = 0;
    for (let i = 0; i < s.length; i++) {
        const digit = s.charCodeAt(i) - 48;
        const diff = Math.abs(digit - pos);
        total += Math.min(diff, 10 - diff);
        pos = digit;
    }
    return total;
};
