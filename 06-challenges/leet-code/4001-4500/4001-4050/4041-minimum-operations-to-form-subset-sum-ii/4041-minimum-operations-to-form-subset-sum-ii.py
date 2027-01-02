# https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/

class Solution:
    def minOperations(self, nums: list[int], sum: int) -> int:
        INF = 10 ** 9
        best = [INF] * (sum + 1)  # best[s] = min operations so that the chosen elements add up to s
        best[0] = 0
        for x in nums:
            options = []  # (value, cost) pairs this element can become: (x >> b) << a with cost a + b
            half, divisions = x, 0
            while half > 0:
                value, cost = half, divisions
                while value <= sum:
                    options.append((value, cost))
                    value *= 2
                    cost += 1
                half //= 2
                divisions += 1
            nextBest = best[:]  # the element may also be left out of the subset
            for value, cost in options:
                for s in range(value, sum + 1):
                    if best[s - value] + cost < nextBest[s]:
                        nextBest[s] = best[s - value] + cost
            best = nextBest
        return -1 if best[sum] >= INF else best[sum]
