// https://leetcode.com/problems/longest-fibonacci-subarray/

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function(nums) {
    let best = 2;
    let cur = 2;
    for (let i = 2; i < nums.length; i++) {
        if (nums[i - 1] + nums[i - 2] === nums[i]) {
            cur++;
        } else {
            cur = 2;
        }
        best = Math.max(best, cur);
    }
    return best;
};
