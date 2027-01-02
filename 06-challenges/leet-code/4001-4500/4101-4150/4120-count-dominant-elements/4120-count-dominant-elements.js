// https://leetcode.com/problems/count-dominant-elements/

/**
 * @param {number[]} nums
 * @return {number}
 */
var countDominantElements = function(nums) {
    const n = nums.length;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        let sum = 0;
        let cnt = 0;
        if (i > 0) {
            sum += nums[i - 1];
            cnt++;
        }
        if (i < n - 1) {
            sum += nums[i + 1];
            cnt++;
        }
        if (cnt === 0 || nums[i] * cnt >= sum) {
            ans++;
        }
    }
    return ans;
};
