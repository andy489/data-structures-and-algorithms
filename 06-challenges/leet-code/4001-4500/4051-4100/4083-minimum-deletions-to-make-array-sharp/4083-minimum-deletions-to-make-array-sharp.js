// https://leetcode.com/problems/minimum-deletions-to-make-array-sharp/

/**
 * @param {number[]} nums
 * @return {number}
 */
var minDeletions = function (nums) {
    let deletions = 0;
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] === nums[i - 1]) {
            deletions++;
        }
    }
    return deletions;
};
