// https://leetcode.com/problems/valid-prefix-sum-rearrangement/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var rearrangeArray = function(nums, k) {
    const n = nums.length;
    // sums reach ~1e14, which is still exact in a double (< 2^53)
    let total = 0;
    for (const x of nums) {
        total += x;
    }
    if (total === k) {
        return [];
    }
    nums.sort((a, b) => a - b);
    let prefix = 0;
    let i = -1; // index where the prefix sum equals k
    for (let idx = 0; idx < n; idx++) {
        prefix += nums[idx];
        if (prefix === k) {
            i = idx;
            break;
        }
    }
    if (i === -1) {
        return nums;
    }
    // here total > k, so i < n - 1
    if (nums[n - 1] !== nums[i]) {
        [nums[i], nums[n - 1]] = [nums[n - 1], nums[i]];
        return nums;
    }
    // nums[i..n-1] are all the maximum value: pull it in front of the last smaller element
    let p = i - 1;
    while (p >= 0 && nums[p] === nums[i]) {
        p--;
    }
    if (p < 0) {
        return [];
    }
    [nums[p], nums[n - 1]] = [nums[n - 1], nums[p]];
    return nums;
};
