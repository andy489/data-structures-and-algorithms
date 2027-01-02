// https://leetcode.com/problems/maximum-alternating-sum-of-squares/

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAlternatingSum = function(nums) {
    const n = nums.length;
    const abs = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        abs[i] = Math.abs(nums[i]);
    }
    abs.sort();
    const minusCount = Math.floor(n / 2); // positions with a minus sign
    let score = 0;
    for (let i = 0; i < n; i++) {
        const square = abs[i] * abs[i];
        if (i < minusCount) {
            score -= square;
        } else {
            score += square;
        }
    }
    return score;
};
