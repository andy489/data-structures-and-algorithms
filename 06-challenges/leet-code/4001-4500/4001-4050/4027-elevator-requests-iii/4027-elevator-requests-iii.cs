// https://leetcode.com/problems/elevator-requests-iii/

// Solution: Bitmask DP over Fulfilment Order (TSP with Release Times) — O(2^m * m^2) time, O(2^m * m) space
public class Solution {
    public long ElevatorRequests(int n, int start, int[][] requests) {
        int m = requests.Length;
        long INF = long.MaxValue / 4;
        long[][] dp = new long[1 << m][];
        for (int mask = 0; mask < (1 << m); mask++) {
            dp[mask] = new long[m];
            Array.Fill(dp[mask], INF);
        }
        for (int j = 0; j < m; j++) {
            dp[1 << j][j] = Math.Max((long) Math.Abs(start - requests[j][1]), (long) requests[j][0]);
        }
        for (int mask = 1; mask < (1 << m); mask++) {
            for (int last = 0; last < m; last++) {
                long cur = dp[mask][last];
                if ((mask & (1 << last)) == 0 || cur >= INF) {
                    continue;
                }
                for (int next = 0; next < m; next++) {
                    if ((mask & (1 << next)) != 0) {
                        continue;
                    }
                    long arrive = cur + Math.Abs(requests[last][1] - requests[next][1]);
                    long time = Math.Max(arrive, (long) requests[next][0]);
                    int nextMask = mask | (1 << next);
                    if (time < dp[nextMask][next]) {
                        dp[nextMask][next] = time;
                    }
                }
            }
        }
        long answer = INF;
        for (int last = 0; last < m; last++) {
            answer = Math.Min(answer, dp[(1 << m) - 1][last]);
        }
        return answer;
    }
}
