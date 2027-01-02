// https://leetcode.com/problems/total-appeal-of-a-string/

// Solution: Count Each Character's Contribution — O(n) time, O(1) space
/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function(s) {
    const n = s.length;
    const last = new Array(26).fill(-1);
    let total = 0; // at most 26 * n * (n + 1) / 2 ~ 1.3e11, safely below 2^53
    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 97;
        total += (i - last[c]) * (n - i);
        last[c] = i;
    }
    return total;
};
