// https://leetcode.com/problems/maximum-gap-between-stations/

/**
 * @param {string} skill
 * @param {string} station
 * @return {number}
 */
var maximumGap = function(skill, station) {
    const n = skill.length;
    const m = station.length;
    const left = new Array(n).fill(0);
    const right = new Array(n).fill(0);
    let p = 0;
    for (let j = 0; j < m && p < n; j++) {
        if (station[j] === skill[p]) {
            left[p] = j;
            p++;
        }
    }
    let q = n - 1;
    for (let j = m - 1; j >= 0 && q >= 0; j--) {
        if (station[j] === skill[q]) {
            right[q] = j;
            q--;
        }
    }
    let gap = 0;
    for (let i = 1; i < n; i++) {
        gap = Math.max(gap, right[i] - left[i - 1]);
    }
    return gap;
};
