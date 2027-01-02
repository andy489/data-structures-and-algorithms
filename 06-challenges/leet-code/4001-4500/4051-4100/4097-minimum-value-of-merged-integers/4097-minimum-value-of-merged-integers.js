// https://leetcode.com/problems/minimum-value-of-merged-integers/

/**
 * @param {number[]} nums
 * @return {number}
 */
var minMergedInteger = function (nums) {
    let best = Infinity;
    for (let i = 0; i < nums.length; i += 2) {
        let shift = 1;
        while (shift <= nums[i + 1]) {
            shift *= 10;
        }
        best = Math.min(best, nums[i] * shift + nums[i + 1]);
    }
    return best;
};
