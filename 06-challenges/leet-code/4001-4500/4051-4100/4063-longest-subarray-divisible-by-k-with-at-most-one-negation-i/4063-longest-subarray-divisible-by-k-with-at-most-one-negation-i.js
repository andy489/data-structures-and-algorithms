// https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestSubarray = function (nums, k) {
    const n = nums.length;
    let best = 0;

    for (let l = 0; l < n; l++) {
        let sumMod = 0;
        const doubledMods = new Set();

        for (let r = l; r < n; r++) {
            sumMod = (((sumMod + nums[r]) % k) + k) % k;
            doubledMods.add((((2 * nums[r]) % k) + k) % k);

            if (sumMod === 0 || doubledMods.has(sumMod)) {
                best = Math.max(best, r - l + 1);
            }
        }
    }

    return best;
};
