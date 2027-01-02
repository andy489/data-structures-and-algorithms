// https://leetcode.com/problems/maximum-billboard-revenue/

/**
 * @param {number[]} positions
 * @param {number[]} revenue
 * @param {number} gap
 * @param {number} boost
 * @return {number}
 */
var maxRevenue = function(positions, revenue, gap, boost) {
    const n = positions.length;

    // first index whose position is >= target (n if none)
    const lowerBound = (target) => {
        let lo = 0;
        let hi = n;
        while (lo < hi) {
            const mid = (lo + hi) >>> 1;
            if (positions[mid] >= target) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    };

    // all sums stay below ~10^15 < 2^53, so plain numbers are exact
    const pre = new Array(n + 1).fill(0); // pre[i]: best normal revenue using cities 0..i-1
    for (let i = 0; i < n; i++) {
        const j = lowerBound(positions[i] - gap + 1); // cities with pos <= p - gap
        pre[i + 1] = Math.max(pre[i], revenue[i] + pre[j]);
    }
    const suf = new Array(n + 1).fill(0); // suf[i]: best normal revenue using cities i..n-1
    for (let i = n - 1; i >= 0; i--) {
        const k = lowerBound(positions[i] + gap); // first city with pos >= p + gap
        suf[i] = Math.max(suf[i + 1], revenue[i] + suf[k]);
    }
    let ans = pre[n];
    for (let i = 0; i < n; i++) {
        const left = lowerBound(positions[i] - 2 * gap + 1);
        const right = lowerBound(positions[i] + 2 * gap);
        ans = Math.max(ans, boost * revenue[i] + pre[left] + suf[right]);
    }
    return ans;
};
