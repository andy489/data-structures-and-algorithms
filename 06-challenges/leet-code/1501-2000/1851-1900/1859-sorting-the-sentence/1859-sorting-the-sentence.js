// https://leetcode.com/problems/sorting-the-sentence/

var sortSentence = function(s) {
    const words = s.split(' ');
    const sorted = new Array(words.length);
    for (const word of words) {
        const pos = word.charCodeAt(word.length - 1) - '1'.charCodeAt(0);
        sorted[pos] = word.slice(0, word.length - 1);
    }
    return sorted.join(' ');
};
