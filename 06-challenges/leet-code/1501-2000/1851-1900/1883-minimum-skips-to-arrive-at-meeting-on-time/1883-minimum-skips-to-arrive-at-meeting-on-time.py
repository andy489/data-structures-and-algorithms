# https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/

class Solution:
    def minSkips(self, dist: list[int], speed: int, hoursBefore: int) -> int:
        n = len(dist)
        INF = float('inf')
        # dp[j] = min time (scaled by speed) using exactly j skips after roads so far
        dp = [0] + [INF] * n

        for i in range(1, n + 1):
            next_dp = [INF] * (n + 1)
            for j in range(i + 1):
                # no skip: round up to next multiple of speed (except last road)
                if dp[j] < INF:
                    if i == n:
                        with_rest = dp[j] + dist[i - 1]
                    else:
                        with_rest = -(-( dp[j] + dist[i - 1]) // speed) * speed
                    if with_rest < next_dp[j]:
                        next_dp[j] = with_rest
                # skip: use j-1 previous skips
                if j > 0 and dp[j - 1] < INF:
                    with_skip = dp[j - 1] + dist[i - 1]
                    if with_skip < next_dp[j]:
                        next_dp[j] = with_skip
            dp = next_dp

        limit = hoursBefore * speed
        for j in range(n + 1):
            if dp[j] <= limit:
                return j
        return -1
