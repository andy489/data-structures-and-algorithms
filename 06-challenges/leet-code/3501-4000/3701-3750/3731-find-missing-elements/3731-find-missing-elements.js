// https://leetcode.com/problems/find-missing-elements/

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findMissingElements = function(nums) {
    const lo = Math.min(...nums);
    const hi = Math.max(...nums);
    const present = new Set(nums);
    const missing = [];
    for (let v = lo + 1; v < hi; v++) {
        if (!present.has(v)) {
            missing.push(v);
        }
    }
    return missing;
};
