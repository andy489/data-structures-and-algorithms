// https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestGoodSubsequence = function(nums) {
    const n = nums.length;
    const isPrime = new Array(n + 1).fill(true);
    isPrime[0] = false;
    if (n >= 1) {
        isPrime[1] = false;
    }
    for (let p = 2; p * p <= n; p++) {
        if (isPrime[p]) {
            for (let m = p * p; m <= n; m += p) {
                isPrime[m] = false;
            }
        }
    }

    const dp = new Array(n).fill(1);
    let ans = 1;
    for (let j = 0; j < n; j++) {
        for (let i = 0; i < j; i++) {
            if (isPrime[j - i] && dp[i] + 1 > dp[j]) {
                dp[j] = dp[i] + 1;
            }
        }
        if (dp[j] > ans) {
            ans = dp[j];
        }
    }
    return ans;
};
