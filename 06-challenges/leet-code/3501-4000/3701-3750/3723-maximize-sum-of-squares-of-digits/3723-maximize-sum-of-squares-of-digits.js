// https://leetcode.com/problems/maximize-sum-of-squares-of-digits/

/**
 * @param {number} num
 * @param {number} sum
 * @return {string}
 */
var maxSumOfSquares = function(num, sum) {
    if (sum > 9 * num) {
        return "";
    }
    const nines = Math.floor(sum / 9);
    const rest = sum % 9;
    let res = "9".repeat(nines);
    if (rest > 0) {
        res += String(rest);
    }
    return res + "0".repeat(num - res.length);
};
