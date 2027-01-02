// https://leetcode.com/problems/minimum-cost-to-delete-array/

/**
 * @param {number[]} nums
 * @return {number}
 */
var minCost = function(nums) {
    const n = nums.length;
    let even = 0; // best sum of an even-sized subset of the interior seen so far
    let odd = Infinity; // best sum of an odd-sized subset (none yet)
    for (let i = 1; i < n - 1; i++) {
        const x = nums[i];
        const nextEven = Math.min(even, odd + x);
        const nextOdd = Math.min(odd, even + x);
        even = nextEven;
        odd = nextOdd;
    }
    return nums[0] + nums[n - 1] + even; // |sum| <= 10^14, exact in a double
};
