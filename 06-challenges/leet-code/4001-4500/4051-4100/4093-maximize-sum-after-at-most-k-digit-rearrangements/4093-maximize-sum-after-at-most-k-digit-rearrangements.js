// https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximizeSum = function (nums, k) {
    const n = nums.length;
    // the sum stays below 10^14, exact in a double
    let total = 0;
    const gains = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        const largest = parseInt(String(nums[i]).split("").sort().reverse().join(""), 10);
        total += nums[i];
        gains[i] = largest - nums[i];
    }

    gains.sort();
    for (let i = 0; i < k; i++) {
        total += gains[n - 1 - i];
    }
    return total;
};
