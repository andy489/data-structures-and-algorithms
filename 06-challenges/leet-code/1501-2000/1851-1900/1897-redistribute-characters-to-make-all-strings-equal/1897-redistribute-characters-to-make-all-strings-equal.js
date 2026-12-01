// https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/

// Solution: Frequency Count — O(n·k) time, O(1) space
var makeEqual = function(words) {
    const freq = new Array(26).fill(0);
    for (const word of words) {
        for (const c of word) {
            freq[c.charCodeAt(0) - 97]++;
        }
    }
    const n = words.length;
    for (const count of freq) {
        if (count % n !== 0) {
            return false;
        }
    }
    return true;
};
