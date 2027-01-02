// https://leetcode.com/problems/elevator-requests-iii/

/**
 * @param {number} n
 * @param {number} start
 * @param {number[][]} requests
 * @return {number}
 */
var elevatorRequests = function(n, start, requests) {
    const m = requests.length;
    const dp = [];
    for (let mask = 0; mask < (1 << m); mask++) {
        dp.push(new Array(m).fill(Infinity));
    }
    for (let j = 0; j < m; j++) {
        dp[1 << j][j] = Math.max(Math.abs(start - requests[j][1]), requests[j][0]);
    }
    for (let mask = 1; mask < (1 << m); mask++) {
        for (let last = 0; last < m; last++) {
            const cur = dp[mask][last];
            if ((mask & (1 << last)) === 0 || cur === Infinity) {
                continue;
            }
            for (let next = 0; next < m; next++) {
                if ((mask & (1 << next)) !== 0) {
                    continue;
                }
                const time = Math.max(cur + Math.abs(requests[last][1] - requests[next][1]), requests[next][0]);
                const nextMask = mask | (1 << next);
                if (time < dp[nextMask][next]) {
                    dp[nextMask][next] = time;
                }
            }
        }
    }
    return Math.min(...dp[(1 << m) - 1]);
};
