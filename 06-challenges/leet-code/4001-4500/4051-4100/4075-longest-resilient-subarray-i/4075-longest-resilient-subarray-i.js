// https://leetcode.com/problems/longest-resilient-subarray-i/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var resilientSubarray = function (nums, k) {
    const n = nums.length;
    let best = 0;

    for (let i = 0; i < n; i++) {
        const r = nums[i] % k;
        let total = 0;
        for (let j = i; j < n && nums[j] % k === r; j++) {
            total += nums[j];
            if (total % k === r) {
                best = Math.max(best, j - i + 1);
            }
        }
    }

    return best;
};
