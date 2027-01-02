// https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/

// Solution: Sort + Greedy — O(n log n) time, O(1) extra space
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var partitionArray = function(nums, k) {
    nums.sort((a, b) => a - b);
    let count = 1;
    let start = nums[0];
    for (const x of nums) {
        if (x - start > k) {
            count++;
            start = x;
        }
    }
    return count;
};
