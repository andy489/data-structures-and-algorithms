// https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/

// Solution: Linear Scan — O(n) time, O(1) space
var checkZeroOnes = function(s) {
    let max1 = 0, max0 = 0, cur = 1;
    for (let i = 0; i < s.length; i++) {
        if (i > 0 && s[i] === s[i - 1]) {
            cur++;
        } else {
            cur = 1;
        }
        if (s[i] === '1') {
            max1 = Math.max(max1, cur);
        } else {
            max0 = Math.max(max0, cur);
        }
    }
    return max1 > max0;
};
