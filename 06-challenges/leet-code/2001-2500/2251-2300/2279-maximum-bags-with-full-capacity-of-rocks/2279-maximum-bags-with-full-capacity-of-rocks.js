// https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/

/**
 * @param {number[]} capacity
 * @param {number[]} rocks
 * @param {number} additionalRocks
 * @return {number}
 */
var maximumBags = function(capacity, rocks, additionalRocks) {
    const n = capacity.length;
    const need = new Array(n);
    for (let i = 0; i < n; i++) {
        need[i] = capacity[i] - rocks[i];
    }
    need.sort((a, b) => a - b);
    let full = 0;
    for (let i = 0; i < n; i++) {
        if (need[i] > additionalRocks) {
            break;
        }
        additionalRocks -= need[i];
        full++;
    }
    return full;
};
