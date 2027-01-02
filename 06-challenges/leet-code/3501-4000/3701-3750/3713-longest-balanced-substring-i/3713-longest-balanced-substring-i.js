// https://leetcode.com/problems/longest-balanced-substring-i/

/**
 * @param {string} s
 * @return {number}
 */
var longestBalanced = function(s) {
    const n = s.length;
    let best = 0;
    for (let i = 0; i < n; i++) {
        const countByChar = new Array(26).fill(0);
        let distinct = 0;
        let maxFreq = 0;
        for (let j = i; j < n; j++) {
            const idx = s.charCodeAt(j) - 97;
            if (countByChar[idx] === 0) {
                distinct++;
            }
            countByChar[idx]++;
            if (countByChar[idx] > maxFreq) {
                maxFreq = countByChar[idx];
            }
            // sum of counts == length <= maxFreq * distinct, equality iff all counts are equal
            if (maxFreq * distinct === j - i + 1) {
                best = Math.max(best, j - i + 1);
            }
        }
    }
    return best;
};
