// https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/

var checkZeroOnes = function(s) {
    let maxOnes = 0, maxZeros = 0;
    let cur = 1;
    for (let i = 1; i < s.length; i++) {
        if (s[i] === s[i - 1]) {
            cur++;
        } else {
            cur = 1;
        }
        if (s[i] === '1') {
            maxOnes = Math.max(maxOnes, cur);
        } else {
            maxZeros = Math.max(maxZeros, cur);
        }
    }
    if (s.length > 0) {
        if (s[0] === '1') {
            maxOnes = Math.max(maxOnes, 1);
        } else {
            maxZeros = Math.max(maxZeros, 1);
        }
    }
    return maxOnes > maxZeros;
};
