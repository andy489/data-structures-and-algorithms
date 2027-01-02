// https://leetcode.com/problems/check-ascii-palindromic/

/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindromic = function(s) {
    const bits = [];
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i);
        for (let b = 7; b >= 0; b--) {
            bits.push((c >> b) & 1);
        }
    }
    let lo = 0;
    let hi = bits.length - 1;
    while (lo < hi) {
        if (bits[lo] !== bits[hi]) {
            return false;
        }
        lo++;
        hi--;
    }
    return true;
};
