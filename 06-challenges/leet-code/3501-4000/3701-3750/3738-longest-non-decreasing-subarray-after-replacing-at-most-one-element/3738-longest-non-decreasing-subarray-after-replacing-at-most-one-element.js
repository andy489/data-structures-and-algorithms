// https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function (nums) {
    const n = nums.length;
    const left = new Array(n).fill(1);
    const right = new Array(n).fill(1);

    for (let i = 1; i < n; ++i) {
        if (nums[i - 1] <= nums[i]) {
            left[i] = left[i - 1] + 1;
        }
    }

    for (let i = n - 2; i >= 0; --i) {
        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    let ans = 1;

    for (let i = 0; i < n; ++i) {
        const l = i > 0 ? left[i - 1] : 0;
        const r = i < n - 1 ? right[i + 1] : 0;

        if (l > 0 && r > 0 && nums[i - 1] > nums[i + 1]) {
            ans = Math.max(ans, Math.max(l, r) + 1);
        } else {
            ans = Math.max(ans, l + r + 1);
        }
    }

    return ans;
};
