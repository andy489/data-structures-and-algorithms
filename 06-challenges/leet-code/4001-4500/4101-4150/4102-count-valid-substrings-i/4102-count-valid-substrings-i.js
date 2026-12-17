// https://leetcode.com/problems/count-valid-substrings-i/

/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function(s) {
    let ans = 0;
    let last = -1; // start index of the latest "abc" ending at or before j
    for (let j = 0; j < s.length; j++) {
        if (j >= 2 && s[j - 2] === 'a' && s[j - 1] === 'b' && s[j] === 'c') {
            last = j - 2;
        }
        ans += j - last;
    }
    return ans;
};
