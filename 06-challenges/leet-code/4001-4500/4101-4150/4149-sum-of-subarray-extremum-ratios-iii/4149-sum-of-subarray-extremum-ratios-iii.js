// https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iii/

/**
 * @param {number[]} nums
 * @return {number}
 */
var extremumRatioSum = function(nums) {
    let ans = 0;
    let run = 0; // length of the run of equal values ending at the current index
    for (let i = 0; i < nums.length; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) {
            run++;
        } else {
            run = 1;
        }
        ans += run; // subarrays of equal values ending at i
    }
    return ans;
};
