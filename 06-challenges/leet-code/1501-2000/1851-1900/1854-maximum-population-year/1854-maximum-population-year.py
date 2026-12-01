# https://leetcode.com/problems/maximum-population-year/

class Solution:
    def maximumPopulation(self, logs: list[list[int]]) -> int:
        diff = [0] * 101  # years 1950..2050 → indices 0..100
        for birth, death in logs:
            diff[birth - 1950] += 1
            diff[death - 1950] -= 1
        max_pop = 0
        best_year = 1950
        pop = 0
        for i in range(101):
            pop += diff[i]
            if pop > max_pop:
                max_pop = pop
                best_year = 1950 + i
        return best_year
