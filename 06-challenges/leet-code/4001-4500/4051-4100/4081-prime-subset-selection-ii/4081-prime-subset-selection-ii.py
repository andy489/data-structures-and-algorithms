# https://leetcode.com/problems/prime-subset-selection-ii/

class Solution:
    def maxPrimeSubset(self, n: int, s: int) -> list[int]:
        primes = [x for x in range(2, n + 1) if all(x % d for d in range(2, int(x ** 0.5) + 1))]
        m = len(primes)
        inf = float('inf')

        min_count = [[inf] * (s + 1) for _ in range(m + 1)]
        min_count[m][0] = 0
        for i in range(m - 1, -1, -1):
            p = primes[i]
            for t in range(s + 1):
                min_count[i][t] = min_count[i + 1][t]
                if t >= p:
                    min_count[i][t] = min(min_count[i][t], min_count[i + 1][t - p] + 1)

        best = 0
        for t in range(s, 0, -1):
            if min_count[0][t] < inf:
                best = t
                break
        if best == 0:
            return []

        chosen = []
        t = best
        for i in range(m):
            p = primes[i]
            if t >= p and min_count[i + 1][t - p] + 1 == min_count[i][t]:
                chosen.append(p)
                t -= p
        return chosen
