// https://leetcode.com/problems/count-consistent-subarrays-i/

/**
 * @param {number[]} nums
 * @return {number}
 */
var countConsistent = function(nums) {
    const n = nums.length;
    let count = 0;
    for (let i = 0; i < n; i++) {
        let and = nums[i];
        let mn = nums[i];
        for (let j = i; j < n; j++) {
            and &= nums[j];
            mn = Math.min(mn, nums[j]);
            if (and === mn) {
                count++;
            }
        }
    }
    return count;
};
