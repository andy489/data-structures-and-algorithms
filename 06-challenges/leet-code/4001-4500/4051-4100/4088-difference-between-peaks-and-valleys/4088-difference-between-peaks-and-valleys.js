// https://leetcode.com/problems/difference-between-peaks-and-valleys/

/**
 * @param {number[]} nums
 * @return {number}
 */
var peakValleyDifference = function (nums) {
    let diff = 0;
    for (let i = 1; i < nums.length - 1; i++) {
        if (nums[i] > nums[i - 1] && nums[i] > nums[i + 1]) {
            diff += nums[i];
        } else if (nums[i] < nums[i - 1] && nums[i] < nums[i + 1]) {
            diff -= nums[i];
        }
    }
    return diff;
};
