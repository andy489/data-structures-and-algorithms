# https://leetcode.com/problems/maximum-score-with-switching-and-decay-penalties-i/

class Solution:
    def maxScore(self, events: list[list[int]], transitionCost: list[list[int]], decay: list[int]) -> int:
        n = len(events)
        NEG = float("-inf")
        # dp[s][k] = best score so far, currently in state s, having stayed in s for exactly k steps (k >= 1)
        dp = [[NEG] * (n + 2) for _ in range(3)]
        for s in range(3):
            dp[s][1] = events[0][s]
        for i in range(1, n):
            best_ending_in = [max(dp[s][1:i + 1]) for s in range(3)]  # best over all run lengths
            nxt = [[NEG] * (n + 2) for _ in range(3)]
            for s in range(3):
                # stay: run length k -> k + 1, pay decay[s] * k
                for k in range(1, i + 1):
                    if dp[s][k] > NEG:
                        nxt[s][k + 1] = dp[s][k] - decay[s] * k + events[i][s]
                # switch from another state p: run length resets to 1
                for p in range(3):
                    if p != s and best_ending_in[p] > NEG:
                        nxt[s][1] = max(nxt[s][1], best_ending_in[p] - transitionCost[p][s] + events[i][s])
            dp = nxt
        return max(max(row) for row in dp)
