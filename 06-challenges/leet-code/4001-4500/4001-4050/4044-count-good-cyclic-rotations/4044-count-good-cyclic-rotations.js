// https://leetcode.com/problems/count-good-cyclic-rotations/

/**
 * @param {number[]} nums
 * @return {number}
 */
var countGoodRotations = function(nums) {
    const n = nums.length;
    const half = n / 2;
    let total = 0;
    for (const x of nums) {
        total += x;
    }
    let firstHalf = 0; // sum of the first n/2 elements of the current rotation
    for (let i = 0; i < half; i++) {
        firstHalf += nums[i];
    }
    let result = 0;
    for (let r = 0; r < n; r++) {
        if (2 * firstHalf > total) { // first half > second half
            result++;
        }
        // rotate by one: drop nums[r] from the front half, take in nums[(r + half) % n]
        firstHalf += nums[(r + half) % n] - nums[r];
    }
    return result;
};
