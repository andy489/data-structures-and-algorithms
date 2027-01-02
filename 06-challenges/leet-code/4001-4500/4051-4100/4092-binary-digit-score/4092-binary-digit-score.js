// https://leetcode.com/problems/binary-digit-score/

/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var calculateScore = function (a, b) {
    const bitCount = (x) => {
        let count = 0;
        while (x > 0) {
            count += x & 1;
            x >>= 1;
        }
        return count;
    };

    const s1 = bitCount(a);
    const s2 = bitCount(b);
    if (s1 >= s2) {
        return s1 * s2;
    }
    return Math.floor(s2 / s1);
};
