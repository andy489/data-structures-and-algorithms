// https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/

/**
 * @param {string[]} words
 * @return {string[]}
 */
var removeAnagrams = function(words) {
    const kept = [];
    let prevKey = null;
    for (const word of words) {
        const key = word.split('').sort().join('');
        if (key !== prevKey) {
            kept.push(word);
            prevKey = key;
        }
    }
    return kept;
};
