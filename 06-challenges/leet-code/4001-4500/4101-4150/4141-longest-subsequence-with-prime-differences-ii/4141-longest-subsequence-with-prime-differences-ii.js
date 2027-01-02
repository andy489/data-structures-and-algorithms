// https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestGoodSubsequence = function(nums) {
    const n = nums.length;
    let lo = nums[0];
    let hi = nums[0];
    for (const x of nums) {
        lo = Math.min(lo, x);
        hi = Math.max(hi, x);
    }
    const maxDiff = hi - lo;

    const isPrime = new Uint8Array(maxDiff + 2).fill(1);
    isPrime[0] = 0;
    isPrime[1] = 0;
    for (let p = 2; p * p <= maxDiff; p++) {
        if (isPrime[p]) {
            for (let m = p * p; m <= maxDiff; m += p) {
                isPrime[m] = 0;
            }
        }
    }

    const dp = new Array(n).fill(1);
    let ans = 1;
    for (let j = 0; j < n; j++) {
        for (let i = 0; i < j; i++) {
            if (isPrime[Math.abs(nums[j] - nums[i])] && dp[i] + 1 > dp[j]) {
                dp[j] = dp[i] + 1;
            }
        }
        if (dp[j] > ans) {
            ans = dp[j];
        }
    }
    return ans;
};
