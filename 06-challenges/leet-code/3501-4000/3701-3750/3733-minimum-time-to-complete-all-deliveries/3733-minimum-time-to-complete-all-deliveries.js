// https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/

/**
 * @param {number[]} d
 * @param {number[]} r
 * @return {number}
 */
var minimumTime = function(d, r) {
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };
    const lcm = r[0] / gcd(r[0], r[1]) * r[1];
    let lo = 1;
    let hi = 100000000000;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        const ok = d[0] <= mid - Math.floor(mid / r[0])
            && d[1] <= mid - Math.floor(mid / r[1])
            && d[0] + d[1] <= mid - Math.floor(mid / lcm);
        if (ok) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
};
