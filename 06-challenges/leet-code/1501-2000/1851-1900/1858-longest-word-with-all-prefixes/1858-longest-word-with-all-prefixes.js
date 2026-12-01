// https://leetcode.com/problems/longest-word-with-all-prefixes/

var longestWord = function(words) {
    const wordSet = new Set(words);
    let best = "";
    for (const word of words) {
        let valid = true;
        for (let i = 1; i < word.length; i++) {
            if (!wordSet.has(word.slice(0, i))) {
                valid = false;
                break;
            }
        }
        if (valid) {
            if (word.length > best.length || (word.length === best.length && word < best)) {
                best = word;
            }
        }
    }
    return best;
};
