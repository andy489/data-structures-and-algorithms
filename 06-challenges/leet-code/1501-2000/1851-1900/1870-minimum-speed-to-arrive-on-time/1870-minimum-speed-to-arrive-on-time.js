// https://leetcode.com/problems/minimum-speed-to-arrive-on-time/

var minSpeedOnTime = function(dist, hour) {
    const n = dist.length;
    if (n > 1 && hour <= n - 1) {
        return -1;
    }

    const canArrive = function(speed) {
        let elapsed = 0;
        for (let i = 0; i < n - 1; i++) {
            elapsed += Math.ceil(dist[i] / speed);
        }
        elapsed += dist[n - 1] / speed;
        return elapsed <= hour;
    };

    let lo = 1, hi = 10000000, ans = -1;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (canArrive(mid)) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
};
