// https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/

var minSkips = function(dist, speed, hoursBefore) {
    const n = dist.length;
    const INF = Number.MAX_SAFE_INTEGER;
    // dp[j] = min time (scaled by speed) using exactly j skips after roads so far
    let dp = new Array(n + 1).fill(INF);
    dp[0] = 0;

    const ceiled = (t) => Math.ceil(t / speed) * speed;

    for (let i = 1; i <= n; i++) {
        const next = new Array(n + 1).fill(INF);
        for (let j = 0; j <= i; j++) {
            // no skip: round up to next multiple of speed (except last road)
            if (dp[j] < INF) {
                const withRest = (i === n) ? dp[j] + dist[i - 1] : ceiled(dp[j] + dist[i - 1]);
                if (withRest < next[j]) {
                    next[j] = withRest;
                }
            }
            // skip: use one more skip
            if (j > 0 && dp[j - 1] < INF) {
                const withSkip = dp[j - 1] + dist[i - 1];
                if (withSkip < next[j]) {
                    next[j] = withSkip;
                }
            }
        }
        dp = next;
    }

    const limit = hoursBefore * speed;
    for (let j = 0; j <= n; j++) {
        if (dp[j] <= limit) {
            return j;
        }
    }
    return -1;
};
