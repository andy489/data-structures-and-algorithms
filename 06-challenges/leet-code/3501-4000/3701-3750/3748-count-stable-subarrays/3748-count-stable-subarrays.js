// https://leetcode.com/problems/count-stable-subarrays/

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var countStableSubarrays = function(nums, queries) {
    const n = nums.length;
    const pre = new Array(n + 1).fill(0); // pre[i + 1] = sum of cnt[0..i]
    let cnt = 0; // stable subarrays ending at i
    for (let i = 0; i < n; i++) {
        if (i > 0 && nums[i - 1] <= nums[i]) {
            cnt++;
        } else {
            cnt = 1;
        }
        pre[i + 1] = pre[i] + cnt;
    }
    const runEnd = new Array(n); // last index of the non-decreasing run containing i
    runEnd[n - 1] = n - 1;
    for (let i = n - 2; i >= 0; i--) {
        runEnd[i] = nums[i] <= nums[i + 1] ? runEnd[i + 1] : i;
    }
    const ans = new Array(queries.length);
    for (let q = 0; q < queries.length; q++) {
        const l = queries[q][0];
        const r = queries[q][1];
        const e = runEnd[l];
        if (e >= r) {
            const m = r - l + 1;
            ans[q] = m * (m + 1) / 2;
        } else {
            const t = e - l + 1;
            ans[q] = t * (t + 1) / 2 + pre[r + 1] - pre[e + 1];
        }
    }
    return ans;
};
