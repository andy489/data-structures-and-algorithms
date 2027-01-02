// https://leetcode.com/problems/min-max-game/

/**
 * @param {number[]} nums
 * @return {number}
 */
var minMaxGame = function(nums) {
    let len = nums.length;
    while (len > 1) {
        len >>= 1;
        for (let i = 0; i < len; i++) {
            if (i % 2 === 0) {
                nums[i] = Math.min(nums[2 * i], nums[2 * i + 1]);
            } else {
                nums[i] = Math.max(nums[2 * i], nums[2 * i + 1]);
            }
        }
    }
    return nums[0];
};
