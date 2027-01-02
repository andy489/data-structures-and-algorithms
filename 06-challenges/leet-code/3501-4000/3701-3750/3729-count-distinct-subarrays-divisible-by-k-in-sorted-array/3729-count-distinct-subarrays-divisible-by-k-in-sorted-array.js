// https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var numGoodSubarrays = function(nums, k) {
    const n = nums.length;
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };
    // all good subarrays counted by position
    const countByRemainder = new Map();
    countByRemainder.set(0, 1);
    let remainder = 0;
    let total = 0;
    for (const x of nums) {
        remainder = (remainder + x) % k;
        const seen = countByRemainder.get(remainder) || 0;
        total += seen;
        countByRemainder.set(remainder, seen + 1);
    }
    // inside each run of equal values, replace positional count by distinct count
    let i = 0;
    while (i < n) {
        let j = i;
        while (j < n && nums[j] === nums[i]) {
            j++;
        }
        const m = j - i;
        const step = k / gcd(k, nums[i]);
        const cnt = Math.floor(m / step);
        const byPosition = cnt * (m + 1) - step * cnt * (cnt + 1) / 2;
        total += cnt - byPosition;
        i = j;
    }
    return total;
};
