// https://leetcode.com/problems/find-mismatched-segments-between-two-strings/

/**
 * @param {string} s1
 * @param {string} s2
 * @return {string[][]}
 */
var findMismatchedSegments = function(s1, s2) {
    const n = s1.length;
    const segments = [];
    let i = 0;
    while (i < n) {
        if (s1[i] === s2[i]) {
            i++;
            continue;
        }
        const start = i;
        while (i < n && s1[i] !== s2[i]) {
            i++;
        }
        segments.push([s1.substring(start, i), s2.substring(start, i)]);
    }
    return segments;
};
