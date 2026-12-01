// https://leetcode.com/problems/distinct-numbers-in-each-subarray/

var distinctNumbers = function(nums, k) {
    const n = nums.length;
    const ans = [];
    const freq = new Array(100001).fill(0);
    let distinct = 0;

    for (let i = 0; i < k; i++) {
        if (freq[nums[i]]++ === 0) {
            distinct++;
        }
    }
    ans.push(distinct);

    for (let i = k; i < n; i++) {
        if (freq[nums[i]]++ === 0) {
            distinct++;
        }
        if (--freq[nums[i - k]] === 0) {
            distinct--;
        }
        ans.push(distinct);
    }

    return ans;
};
