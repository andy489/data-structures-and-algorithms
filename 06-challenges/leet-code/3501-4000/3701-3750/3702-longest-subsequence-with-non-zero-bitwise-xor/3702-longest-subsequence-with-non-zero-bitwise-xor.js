// https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function(nums) {
    let total = 0;
    let hasNonZero = false;
    for (const x of nums) {
        total ^= x;
        if (x !== 0) {
            hasNonZero = true;
        }
    }
    if (total !== 0) {
        return nums.length;
    }
    return hasNonZero ? nums.length - 1 : 0;
};
