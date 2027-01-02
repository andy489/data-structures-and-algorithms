// https://leetcode.com/problems/rearrange-characters-to-make-target-string/

/**
 * @param {string} s
 * @param {string} target
 * @return {number}
 */
var rearrangeCharacters = function(s, target) {
    const have = new Array(26).fill(0);
    const need = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) {
        have[s.charCodeAt(i) - 97]++;
    }
    for (let i = 0; i < target.length; i++) {
        need[target.charCodeAt(i) - 97]++;
    }
    let answer = Infinity;
    for (let c = 0; c < 26; c++) {
        if (need[c] > 0) {
            answer = Math.min(answer, Math.floor(have[c] / need[c]));
        }
    }
    return answer;
};
