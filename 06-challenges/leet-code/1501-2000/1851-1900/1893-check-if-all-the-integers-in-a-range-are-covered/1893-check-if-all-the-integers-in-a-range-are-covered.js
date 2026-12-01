// https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/

var isCovered = function(ranges, left, right) {
    const diff = new Array(52).fill(0); // indices 1..50 used
    for (const [start, end] of ranges) {
        diff[start]++;
        diff[end + 1]--;
    }
    let coverage = 0;
    for (let i = 1; i <= right; i++) {
        coverage += diff[i];
        if (i >= left && coverage === 0) {
            return false;
        }
    }
    return true;
};
