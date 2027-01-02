// https://leetcode.com/problems/count-integers-appearing-in-a-single-block/

/**
 * @param {number[]} nums
 * @return {number}
 */
var countSpecialIntegers = function(nums) {
    const blockCountByValue = new Map();
    for (let i = 0; i < nums.length; i++) {
        if (i === 0 || nums[i] !== nums[i - 1]) {
            blockCountByValue.set(nums[i], (blockCountByValue.get(nums[i]) || 0) + 1);
        }
    }
    let special = 0;
    for (const cnt of blockCountByValue.values()) {
        if (cnt === 1) {
            special++;
        }
    }
    return special;
};
