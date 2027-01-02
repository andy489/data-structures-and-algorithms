# https://leetcode.com/problems/elevator-requests-iii/

class Solution:
    def elevatorRequests(self, n: int, start: int, requests: list[list[int]]) -> int:
        m = len(requests)
        INF = float('inf')
        dp = [[INF] * m for _ in range(1 << m)]
        for j in range(m):
            dp[1 << j][j] = max(abs(start - requests[j][1]), requests[j][0])
        for mask in range(1, 1 << m):
            for last in range(m):
                cur = dp[mask][last]
                if not (mask >> last) & 1 or cur == INF:
                    continue
                for nxt in range(m):
                    if (mask >> nxt) & 1:
                        continue
                    time = max(cur + abs(requests[last][1] - requests[nxt][1]), requests[nxt][0])
                    next_mask = mask | (1 << nxt)
                    if time < dp[next_mask][nxt]:
                        dp[next_mask][nxt] = time
        return min(dp[(1 << m) - 1])
