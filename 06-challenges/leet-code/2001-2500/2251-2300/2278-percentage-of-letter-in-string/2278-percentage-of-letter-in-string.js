// https://leetcode.com/problems/percentage-of-letter-in-string/

/**
 * @param {string} s
 * @param {character} letter
 * @return {number}
 */
var percentageLetter = function(s, letter) {
    let count = 0;
    for (let i = 0; i < s.length; i++) {
        if (s[i] === letter) {
            count++;
        }
    }
    return Math.floor(count * 100 / s.length);
};
