// https://leetcode.com/problems/count-subarrays-with-loose-bounds/

/**
 * @param {number[]} nums
 * @param {number} minK
 * @param {number} maxK
 * @return {number}
 */
var countSubarrays = function (nums, minK, maxK) {
    let result = 0;
    let run = 0; // length of the current streak of in-range elements
    for (const x of nums) {
        if (x >= minK && x <= maxK) {
            run++;
            result += run;
        } else {
            run = 0;
        }
    }
    return result;
};
