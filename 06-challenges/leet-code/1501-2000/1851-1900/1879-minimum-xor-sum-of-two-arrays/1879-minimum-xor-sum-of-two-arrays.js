// https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/

var minimumXORSum = function(nums1, nums2) {
    const n = nums1.length;
    const INF = Infinity;
    const dp = new Array(1 << n).fill(INF);
    dp[0] = 0;
    for (let mask = 0; mask < (1 << n); mask++) {
        if (dp[mask] === INF) {
            continue;
        }
        const i = mask.toString(2).split('').filter(c => c === '1').length;
        if (i === n) {
            break;
        }
        for (let j = 0; j < n; j++) {
            if ((mask & (1 << j)) === 0) {
                const next = mask | (1 << j);
                dp[next] = Math.min(dp[next], dp[mask] + (nums1[i] ^ nums2[j]));
            }
        }
    }
    return dp[(1 << n) - 1];
};
