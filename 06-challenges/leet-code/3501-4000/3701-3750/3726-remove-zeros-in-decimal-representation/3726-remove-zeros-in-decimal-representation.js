// https://leetcode.com/problems/remove-zeros-in-decimal-representation/

/**
 * @param {number} n
 * @return {number}
 */
var removeZeros = function(n) {
    let result = 0;
    let place = 1;
    while (n > 0) {
        const digit = n % 10;
        if (digit !== 0) {
            result += digit * place;
            place *= 10;
        }
        n = Math.floor(n / 10);
    }
    return result;
};
