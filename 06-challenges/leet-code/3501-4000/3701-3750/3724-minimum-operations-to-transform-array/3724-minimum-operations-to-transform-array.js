// https://leetcode.com/problems/minimum-operations-to-transform-array/

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minOperations = function(nums1, nums2) {
    const n = nums1.length;
    const target = nums2[n];
    let total = 1; // the single append operation
    let extra = Infinity; // cheapest extra cost to make the copy reach target
    for (let i = 0; i < n; i++) {
        const a = nums1[i];
        const b = nums2[i];
        total += Math.abs(a - b);
        const lo = Math.min(a, b);
        const hi = Math.max(a, b);
        let dist = 0;
        if (target < lo) {
            dist = lo - target;
        } else if (target > hi) {
            dist = target - hi;
        }
        extra = Math.min(extra, dist);
    }
    return total + extra;
};
