// https://leetcode.com/problems/count-consistent-subarrays-ii/

/**
 * @param {number[]} nums
 * @return {number}
 */
var countConsistent = function(nums) {
    const n = nums.length;
    const bits = 20; // nums[i] <= 10^6 < 2^20
    const left = new Array(n).fill(0);
    const lastUnset = new Array(bits).fill(-1);
    const lastIndexByVal = new Map();
    for (let i = 0; i < n; i++) {
        const v = nums[i];
        let l = lastIndexByVal.has(v) ? lastIndexByVal.get(v) : -1;
        for (let b = 0; b < bits; b++) {
            if ((v >> b) & 1) {
                l = Math.max(l, lastUnset[b]);
            } else {
                lastUnset[b] = i;
            }
        }
        left[i] = l;
        lastIndexByVal.set(v, i);
    }
    let ans = 0; // at most ~2 * 10^10, exact in a double
    const nextUnset = new Array(bits).fill(n);
    for (let i = n - 1; i >= 0; i--) {
        const v = nums[i];
        let r = n;
        for (let b = 0; b < bits; b++) {
            if ((v >> b) & 1) {
                r = Math.min(r, nextUnset[b]);
            } else {
                nextUnset[b] = i;
            }
        }
        ans += (i - left[i]) * (r - i);
    }
    return ans;
};
