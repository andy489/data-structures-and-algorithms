// https://leetcode.com/problems/maximum-product-pair-with-target-sum/

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var maxProductPair = function (nums, target) {
    const indexByValue = new Map();
    for (let i = 0; i < nums.length; i++) {
        indexByValue.set(nums[i], i);
    }

    let result = [-1, -1];
    let best = null;

    for (let i = 0; i < nums.length; i++) {
        const need = target - nums[i];
        if (need < nums[i] && indexByValue.has(need)) {
            const product = nums[i] * need;
            if (best === null || product > best) {
                best = product;
                result = [i, indexByValue.get(need)];
            }
        }
    }

    return result;
};
