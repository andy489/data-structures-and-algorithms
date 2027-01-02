// https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/

/**
 * @param {number[]} nums
 * @return {number}
 */
var minCost = function(nums) {
    const n = nums.length;
    let best = Infinity;
    let l = 0;
    while (l < n) {
        let r = l;
        while (r + 1 < n && nums[r + 1] === nums[l]) {
            r++;
        }
        // run [l..r] needs a pivot index in [1, n - 2]
        if (Math.max(l, 1) <= Math.min(r, n - 2)) {
            const v = nums[l];
            const left = l === 0 ? 0 : l * v;
            const right = r === n - 1 ? 0 : (n - 1 - r) * v;
            best = Math.min(best, left + right); // < 2 * 10^14, exact in a double
        }
        l = r + 1;
    }
    return best;
};
