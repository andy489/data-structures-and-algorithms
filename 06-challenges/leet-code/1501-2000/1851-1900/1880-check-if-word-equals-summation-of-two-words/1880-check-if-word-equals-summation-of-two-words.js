// https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/

var isSumEqual = function(firstWord, secondWord, targetWord) {
    const wordValue = (word) => {
        let value = 0;
        for (const ch of word) {
            value = value * 10 + (ch.charCodeAt(0) - 'a'.charCodeAt(0));
        }
        return value;
    };
    return wordValue(firstWord) + wordValue(secondWord) === wordValue(targetWord);
};
