# https://leetcode.com/problems/maximize-score-after-zeroing-subtrees/

class Solution:
    def maxScore(self, parent: list[int], op: list[int], score: list[int]) -> int:
        n = len(parent)
        child_count = [0] * n
        for i in range(1, n):
            child_count[parent[i]] += 1

        inf = float('inf')
        sum_dp = [0] * n
        min_dp = [inf] * n
        dp = [0] * n

        queue = [i for i in range(n) if child_count[i] == 0]
        for u in queue:  # the list grows while we iterate
            if min_dp[u] == inf:
                dp[u] = score[u]  # leaf
            elif op[u] == 1:
                dp[u] = score[u] + sum_dp[u] - min_dp[u]
            else:
                dp[u] = score[u] + sum_dp[u] - min(0, min_dp[u])
            p = parent[u]
            if p >= 0:
                sum_dp[p] += dp[u]
                min_dp[p] = min(min_dp[p], dp[u])
                child_count[p] -= 1
                if child_count[p] == 0:
                    queue.append(p)
        return dp[0]
