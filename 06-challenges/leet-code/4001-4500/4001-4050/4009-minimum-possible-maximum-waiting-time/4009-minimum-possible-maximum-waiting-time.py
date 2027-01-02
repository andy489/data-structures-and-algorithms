# https://leetcode.com/problems/minimum-possible-maximum-waiting-time/

class Solution:
    def minMaxWaitingTime(self, demand: list[int], fuel: list[int]) -> int:
        n = len(demand)
        base = 10000  # value = served * base + (base - 1 - maxWait), larger is better
        side = 21  # relative free times are in [0, 20]
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + demand[i]
        # dp[i][used0][a][b]
        dp = [[[[base - 1] * side for _ in range(side)] for _ in range(fuel[0] + 1)] for _ in range(n + 1)]
        for i in range(n - 1, -1, -1):
            d = demand[i]
            lo = max(0, prefix[i] - fuel[1])
            hi = min(fuel[0], prefix[i])
            for used0 in range(lo, hi + 1):
                used1 = prefix[i] - used0
                for a in range(side):
                    for b in range(side):
                        best = base - 1  # nobody can be served
                        if used0 + d <= fuel[0]:
                            child = dp[i + 1][used0 + d][d][max(0, b - a)]
                            served = child // base + 1
                            max_wait = max(a, base - 1 - child % base)
                            best = max(best, served * base + (base - 1 - max_wait))
                        if used1 + d <= fuel[1]:
                            child = dp[i + 1][used0][max(0, a - b)][d]
                            served = child // base + 1
                            max_wait = max(b, base - 1 - child % base)
                            best = max(best, served * base + (base - 1 - max_wait))
                        dp[i][used0][a][b] = best
        answer = dp[0][0][0][0]
        if answer // base == 0:
            return -1
        return base - 1 - answer % base
