// https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxEqualAdjacentPairs = function (nums) {
    let equalPairs = 0;
    let bestGain = 0;
    const gainByValuePair = new Map();
    for (let i = 0; i + 1 < nums.length; i++) {
        const a = nums[i];
        const b = nums[i + 1];
        if (a === b) {
            equalPairs++;
        } else {
            // a and b are <= 1e9, so this key is an exact integer below 2^53
            const key = Math.min(a, b) * 1000000001 + Math.max(a, b);
            const gain = (gainByValuePair.get(key) || 0) + 1;
            gainByValuePair.set(key, gain);
            bestGain = Math.max(bestGain, gain);
        }
    }

    return equalPairs + bestGain;
};
