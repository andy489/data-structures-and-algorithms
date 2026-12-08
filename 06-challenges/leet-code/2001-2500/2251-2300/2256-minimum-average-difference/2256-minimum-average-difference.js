// https://leetcode.com/problems/minimum-average-difference/

/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function (nums) {
    const n = nums.length;
    let total = 0;
    for (const x of nums) {
        total += x;
    }

    let prefix = 0;
    let best = Infinity;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        prefix += nums[i];
        const left = Math.floor(prefix / (i + 1));
        const right = i === n - 1 ? 0 : Math.floor((total - prefix) / (n - i - 1));
        const diff = Math.abs(left - right);
        if (diff < best) {
            best = diff;
            ans = i;
        }
    }
    return ans;
};
