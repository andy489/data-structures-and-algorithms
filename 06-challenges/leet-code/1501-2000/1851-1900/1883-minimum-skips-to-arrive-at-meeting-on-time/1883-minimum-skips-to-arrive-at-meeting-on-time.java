// https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/

// Solution: DP on (roads, skips) with integer arithmetic — O(n^2) time, O(n) space
class Solution {
    public int minSkips(int[] dist, int speed, int hoursBefore) {
        int n = dist.length;
        // dp[j] = minimum time (scaled by speed) to traverse roads so far
        //         using exactly j skips
        long INF = Long.MAX_VALUE / 2;
        long[] dp = new long[n + 1];
        for (int j = 1; j <= n; j++) {
            dp[j] = INF;
        }

        for (int i = 1; i <= n; i++) {
            long[] next = new long[n + 1];
            for (int j = 0; j <= n; j++) {
                next[j] = INF;
            }
            for (int j = 0; j <= i; j++) {
                // option: do not skip — round up to next multiple of speed
                // (except last road: no rounding needed)
                if (dp[j] < INF) {
                    long withRest;
                    if (i == n) {
                        withRest = dp[j] + dist[i - 1];
                    } else {
                        withRest = ceiled(dp[j] + dist[i - 1], speed);
                    }
                    if (withRest < next[j]) {
                        next[j] = withRest;
                    }
                }
                // option: skip the rest (use j-1 skips from previous state)
                if (j > 0 && dp[j - 1] < INF) {
                    long withSkip = dp[j - 1] + dist[i - 1];
                    if (i == n) {
                        // already exact, no ceiled needed
                    }
                    if (withSkip < next[j]) {
                        next[j] = withSkip;
                    }
                }
            }
            dp = next;
        }

        long limit = (long) hoursBefore * speed;
        for (int j = 0; j <= n; j++) {
            if (dp[j] <= limit) {
                return j;
            }
        }
        return -1;
    }

    private long ceiled(long time, int speed) {
        return ((time + speed - 1) / speed) * speed;
    }
}
