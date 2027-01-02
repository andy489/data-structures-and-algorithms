// https://leetcode.com/problems/count-magical-substring-pairs-i/

/**
 * @param {string} s
 * @return {number}
 */
var countMagicalPairs = function (s) {
    const n = s.length;
    let result = 0;

    for (let j = 0; j < n - 1; j++) {
        const leftCountByDistinct = new Array(27).fill(0);
        const rightCountByDistinct = new Array(27).fill(0);

        // every start i <= j: s1 = s[i..j]
        let mask = 0;
        let distinct = 0;
        for (let i = j; i >= 0; i--) {
            const bit = 1 << (s.charCodeAt(i) - 97);
            if ((mask & bit) === 0) {
                mask |= bit;
                distinct++;
            }
            leftCountByDistinct[distinct]++;
        }

        // every end k > j: s2 = s[j + 1..k]
        mask = 0;
        distinct = 0;
        for (let k = j + 1; k < n; k++) {
            const bit = 1 << (s.charCodeAt(k) - 97);
            if ((mask & bit) === 0) {
                mask |= bit;
                distinct++;
            }
            rightCountByDistinct[distinct]++;
        }

        for (let d = 1; d <= 26; d++) {
            result += leftCountByDistinct[d] * rightCountByDistinct[d];
        }
    }
    return result;
};
