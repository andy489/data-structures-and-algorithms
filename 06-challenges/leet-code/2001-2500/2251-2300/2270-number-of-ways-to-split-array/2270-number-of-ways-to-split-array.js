// https://leetcode.com/problems/number-of-ways-to-split-array/

// Solution: Running Prefix Sum — O(n) time, O(1) space
/**
 * @param {number[]} nums
 * @return {number}
 */
var waysToSplitArray = function(nums) {
    const n = nums.length;
    let total = 0;
    for (const x of nums) {
        total += x;
    }
    let left = 0;
    let count = 0;
    for (let i = 0; i < n - 1; i++) {
        left += nums[i];
        if (left >= total - left) {
            count++;
        }
    }
    return count;
};
