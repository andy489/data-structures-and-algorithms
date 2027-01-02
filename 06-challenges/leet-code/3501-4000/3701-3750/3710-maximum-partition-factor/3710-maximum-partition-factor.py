# https://leetcode.com/problems/maximum-partition-factor/

class Solution:
    def maxPartitionFactor(self, points: list[list[int]]) -> int:
        n = len(points)
        if n == 2:
            return 0
        xs = [p[0] for p in points]
        ys = [p[1] for p in points]

        # true if the graph of pairs with distance < d is bipartite
        def canSplit(d: int) -> bool:
            color = [0] * n  # 0 = unvisited, 1 / 2 = the two groups
            for s in range(n):
                if color[s] != 0:
                    continue
                color[s] = 1
                queue = [s]
                for u in queue:
                    xu = xs[u]
                    yu = ys[u]
                    for v in range(n):
                        if v != u and abs(xu - xs[v]) + abs(yu - ys[v]) < d:
                            if color[v] == 0:
                                color[v] = 3 - color[u]
                                queue.append(v)
                            elif color[v] == color[u]:
                                return False
            return True

        lo = 0  # always feasible
        hi = 400_000_001  # never feasible for n >= 3 (complete graph has a triangle)
        while hi - lo > 1:
            mid = (lo + hi) // 2
            if canSplit(mid):
                lo = mid
            else:
                hi = mid
        return lo
