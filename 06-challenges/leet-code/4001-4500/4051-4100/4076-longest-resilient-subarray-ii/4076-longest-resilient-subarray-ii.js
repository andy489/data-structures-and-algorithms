// https://leetcode.com/problems/longest-resilient-subarray-ii/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var resilientSubarray = function (nums, k) {
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };

    const n = nums.length;
    let best = 0;

    let i = 0;
    while (i < n) {
        const r = nums[i] % k;
        let j = i;
        while (j < n && nums[j] % k === r) {
            j++;
        }

        const len = j - i;
        const g = k / gcd(r, k);
        best = Math.max(best, 1 + Math.floor((len - 1) / g) * g);
        i = j;
    }

    return best;
};
