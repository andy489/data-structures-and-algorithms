// https://leetcode.com/problems/sum-of-subarray-extremum-ratios-i/

/**
 * @param {number[]} nums
 * @return {number}
 */
var extremumRatioSum = function(nums) {
    const n = nums.length;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        let mx = nums[i];
        let mn = nums[i];
        for (let j = i; j < n; j++) {
            mx = Math.max(mx, nums[j]);
            mn = Math.min(mn, nums[j]);
            ans += mx / mn;
        }
    }
    return ans;
};
