# https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/

class Solution:
    def minDays(self, n: int) -> int:
        # triangular numbers T(k) = k(k+1)/2 together with the cost k + 1 of a streak of length k
        streaks = []
        k = 1
        while k * (k + 1) // 2 <= n:
            streaks.append((k * (k + 1) // 2, k + 1))
            k += 1
        INF = float('inf')
        # dp[s]: min days to score exactly s when every streak of length k costs k + 1 days (k earning days + 1 skip)
        dp = [INF] * (n + 1)
        dp[0] = 0
        for s in range(1, n + 1):
            best = INF
            for points, cost in streaks:
                if points > s:
                    break
                best = min(best, dp[s - points] + cost)
            dp[s] = best
        return dp[n] - 1  # no skip is needed after the last streak
