// https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxValue = function (nums) {
    const n = nums.length;

    // sums stay below ~1e14, which is exact in a double (< 2^53)
    let total = 0;
    const prefix = new Array(n + 1).fill(0);
    for (let j = 1; j <= n; j++) {
        const signed = j % 2 === 1 ? nums[j - 1] : -nums[j - 1];
        total += signed;
        prefix[j] = prefix[j - 1] + signed;
    }

    // bestPrefix[p] = max prefix sum P[i] seen so far with i % 2 === p
    const bestPrefix = [-Infinity, -Infinity];
    let minEven = 0;
    for (let j = 2; j <= n; j++) {
        const older = j - 2;
        bestPrefix[older % 2] = Math.max(bestPrefix[older % 2], prefix[older]);
        minEven = Math.min(minEven, prefix[j] - bestPrefix[j % 2]);
    }

    return total - 2 * minEven;
};
