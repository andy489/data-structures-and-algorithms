// https://leetcode.com/problems/smallest-missing-multiple-of-k/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var missingMultiple = function(nums, k) {
    const present = new Set(nums);
    let multiple = k;
    while (present.has(multiple)) {
        multiple += k;
    }
    return multiple;
};
