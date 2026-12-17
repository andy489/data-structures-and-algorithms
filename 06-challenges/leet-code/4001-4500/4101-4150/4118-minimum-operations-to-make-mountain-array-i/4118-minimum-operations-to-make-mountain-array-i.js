// https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/

/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function(nums) {
    const n = nums.length;
    if (n < 3) {
        return -1;
    }

    const V = Math.max(...nums) + n + 1;
    const INF = 1e8;

    // inc[i][v] = min cost for t[0..i] strictly increasing with t[i] = v
    const inc = Array.from({length: n}, () => new Array(V + 1).fill(INF));
    for (let v = 1; v <= V; v++) {
        inc[0][v] = Math.abs(nums[0] - v);
    }
    for (let i = 1; i < n; i++) {
        let best = INF; // min of inc[i - 1][u] for u < v
        for (let v = 1; v <= V; v++) {
            inc[i][v] = best + Math.abs(nums[i] - v);
            best = Math.min(best, inc[i - 1][v]);
        }
    }

    // dec[i][v] = min cost for t[i..n-1] strictly decreasing with t[i] = v
    const dec = Array.from({length: n}, () => new Array(V + 1).fill(INF));
    for (let v = 1; v <= V; v++) {
        dec[n - 1][v] = Math.abs(nums[n - 1] - v);
    }
    for (let i = n - 2; i >= 0; i--) {
        let best = INF; // min of dec[i + 1][u] for u < v
        for (let v = 1; v <= V; v++) {
            dec[i][v] = best + Math.abs(nums[i] - v);
            best = Math.min(best, dec[i + 1][v]);
        }
    }

    let ans = INF;
    for (let p = 1; p < n - 1; p++) {
        for (let v = 1; v <= V; v++) {
            ans = Math.min(ans, inc[p][v] + dec[p][v] - Math.abs(nums[p] - v));
        }
    }
    return ans;
};
