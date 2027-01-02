// https://leetcode.com/problems/equal-score-substrings/

/**
 * @param {string} s
 * @return {boolean}
 */
var scoreBalance = function(s) {
    const n = s.length;
    let total = 0;
    for (let i = 0; i < n; i++) {
        total += s.charCodeAt(i) - 96;
    }
    if (total % 2 !== 0) {
        return false;
    }
    const half = total / 2;
    let prefix = 0;
    for (let i = 0; i < n - 1; i++) { // the right part must stay non-empty
        prefix += s.charCodeAt(i) - 96;
        if (prefix === half) {
            return true;
        }
    }
    return false;
};
