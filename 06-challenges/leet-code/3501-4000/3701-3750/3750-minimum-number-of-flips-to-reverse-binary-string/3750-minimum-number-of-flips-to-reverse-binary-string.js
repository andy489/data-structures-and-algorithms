// https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/

/**
 * @param {number} n
 * @return {number}
 */
var minimumFlips = function(n) {
    const s = n.toString(2);
    const len = s.length;
    let flips = 0;
    for (let i = 0; i < Math.floor(len / 2); i++) {
        if (s[i] !== s[len - 1 - i]) {
            flips += 2; // both positions of a mismatched pair must be flipped
        }
    }
    return flips;
};
