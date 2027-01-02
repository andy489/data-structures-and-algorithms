// https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/

/**
 * @param {number[]} capacity
 * @return {number}
 */
var countStableSubarrays = function(capacity) {
    const n = capacity.length;
    const prefix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + capacity[i];
    }
    const countByKey = new Map(); // "capacity[l],prefix[l + 1]" -> number of such left ends
    let ans = 0;
    for (let r = 2; r < n; r++) {
        const l = r - 2;
        const key = capacity[l] + "," + prefix[l + 1];
        countByKey.set(key, (countByKey.get(key) || 0) + 1);
        ans += countByKey.get(capacity[r] + "," + (prefix[r] - capacity[r])) || 0;
    }
    return ans;
};
