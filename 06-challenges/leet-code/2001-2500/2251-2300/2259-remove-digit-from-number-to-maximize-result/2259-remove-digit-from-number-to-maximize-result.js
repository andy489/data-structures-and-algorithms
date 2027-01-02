// https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/

// Solution: Greedy (First Occurrence Before a Larger Digit, Else Last Occurrence) — O(n) time, O(n) space
/**
 * @param {string} number
 * @param {character} digit
 * @return {string}
 */
var removeDigit = function(number, digit) {
    const n = number.length;
    let last = -1;
    for (let i = 0; i < n; i++) {
        if (number[i] === digit) {
            if (i + 1 < n && number[i + 1] > digit) {
                return number.slice(0, i) + number.slice(i + 1);
            }
            last = i;
        }
    }
    return number.slice(0, last) + number.slice(last + 1);
};
