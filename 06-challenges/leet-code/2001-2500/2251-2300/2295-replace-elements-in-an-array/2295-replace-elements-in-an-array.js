// https://leetcode.com/problems/replace-elements-in-an-array/

/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function (nums, operations) {
    const position = new Map();
    for (let i = 0; i < nums.length; i++) {
        position.set(nums[i], i);
    }

    for (const [oldVal, newVal] of operations) {
        const idx = position.get(oldVal);
        position.delete(oldVal);
        nums[idx] = newVal;
        position.set(newVal, idx);
    }
    return nums;
};
