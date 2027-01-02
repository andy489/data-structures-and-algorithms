// https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/

/**
 * @param {string} num
 * @return {boolean}
 */
var digitCount = function(num) {
    const n = num.length;
    const countByDigit = new Array(10).fill(0);
    for (let i = 0; i < n; i++) {
        countByDigit[num.charCodeAt(i) - 48]++;
    }
    for (let i = 0; i < n; i++) {
        if (countByDigit[i] !== num.charCodeAt(i) - 48) {
            return false;
        }
    }
    return true;
};
