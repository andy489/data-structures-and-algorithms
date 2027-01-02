// https://leetcode.com/problems/substring-with-largest-variance/

// Solution: Kadane for Every Ordered Pair of Letters — O(26² · n) time, O(1) space
/**
 * @param {string} s
 * @return {number}
 */
var largestVariance = function(s) {
    const countByLetter = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) {
        countByLetter[s.charCodeAt(i) - 97]++;
    }
    let best = 0;
    for (let a = 0; a < 26; a++) {
        for (let b = 0; b < 26; b++) {
            if (a === b || countByLetter[a] === 0 || countByLetter[b] === 0) {
                continue;
            }
            let major = 0;
            let minor = 0;
            let remainingB = countByLetter[b];
            for (let i = 0; i < s.length; i++) {
                const ch = s.charCodeAt(i) - 97;
                if (ch === a) {
                    major++;
                } else if (ch === b) {
                    minor++;
                    remainingB--;
                }
                if (minor > 0) {
                    best = Math.max(best, major - minor);
                }
                if (minor > major && remainingB > 0) {
                    major = 0;
                    minor = 0;
                }
            }
        }
    }
    return best;
};
