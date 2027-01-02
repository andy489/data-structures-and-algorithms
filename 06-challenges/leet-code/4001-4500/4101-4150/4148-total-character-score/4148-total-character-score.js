// https://leetcode.com/problems/total-character-score/

/**
 * @param {string} word
 * @param {string} chars
 * @param {number[]} limits
 * @return {number}
 */
var calculateScore = function(word, chars, limits) {
    const limitByChar = new Array(26).fill(0);
    for (let i = 0; i < chars.length; i++) {
        limitByChar[chars.charCodeAt(i) - 97] = limits[i];
    }
    const seenCount = new Array(26).fill(0);
    let score = 0;
    for (let i = 0; i < word.length; i++) {
        const c = word.charCodeAt(i) - 97;
        if (seenCount[c] < limitByChar[c]) {
            score++;
        }
        seenCount[c]++;
    }
    return score;
};
