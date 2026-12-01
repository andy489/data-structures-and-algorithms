// https://leetcode.com/problems/cutting-ribbons/

var maxLength = function(ribbons, k) {
    const canCut = function(len) {
        let pieces = 0;
        for (const r of ribbons) {
            pieces += Math.floor(r / len);
        }
        return pieces >= k;
    };

    let lo = 1, hi = Math.max(...ribbons), ans = 0;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (canCut(mid)) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return ans;
};
