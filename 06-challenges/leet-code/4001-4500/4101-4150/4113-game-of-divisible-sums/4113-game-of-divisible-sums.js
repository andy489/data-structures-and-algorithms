// https://leetcode.com/problems/game-of-divisible-sums/

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxDifference = function(nums) {
    const n = nums.length;
    const dp = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        const one = nums[i];
        let best;
        if (one % 3 === 0) {
            best = one - dp[i + 1];
        } else {
            best = one + dp[i + 1];
        }
        if (i + 2 <= n) {
            const two = nums[i] + nums[i + 1];
            let option;
            if (two % 3 === 0) {
                option = two - dp[i + 2];
            } else {
                option = two + dp[i + 2];
            }
            best = Math.max(best, option);
        }
        dp[i] = best;
    }
    return dp[0];
};
