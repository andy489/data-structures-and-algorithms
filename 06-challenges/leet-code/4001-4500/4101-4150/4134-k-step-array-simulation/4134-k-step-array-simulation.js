// https://leetcode.com/problems/k-step-array-simulation/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var simulateArray = function(nums, k) {
    const n = nums.length;
    for (let step = 0; step < k; step++) {
        const updated = nums.slice();
        for (let i = 0; i < n; i++) {
            if (i > 0 && nums[i] > nums[i - 1]) {
                updated[i]++;
            }
            if (i < n - 1 && nums[i] <= nums[i + 1]) {
                updated[i]--;
            }
        }
        nums = updated;
    }
    return nums;
};
