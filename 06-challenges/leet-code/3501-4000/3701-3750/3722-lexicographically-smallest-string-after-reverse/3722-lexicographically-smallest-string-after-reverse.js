// https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/

/**
 * @param {string} s
 * @return {string}
 */
var lexSmallest = function(s) {
    const n = s.length;
    const reverse = (str) => str.split("").reverse().join("");
    let best = s;
    for (let k = 1; k <= n; k++) {
        const prefixRev = reverse(s.substring(0, k)) + s.substring(k);
        if (prefixRev < best) {
            best = prefixRev;
        }
        const suffixRev = s.substring(0, n - k) + reverse(s.substring(n - k));
        if (suffixRev < best) {
            best = suffixRev;
        }
    }
    return best;
};
