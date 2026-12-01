// https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/

var minPairSum = function(nums) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    let maxPairSum = 0;
    for (let i = 0; i < n / 2; i++) {
        maxPairSum = Math.max(maxPairSum, nums[i] + nums[n - 1 - i]);
    }
    return maxPairSum;
};
