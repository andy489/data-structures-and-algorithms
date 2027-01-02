# https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/

class Solution:
    def countCoprime(self, mat: list[list[int]]) -> int:
        MOD = 10**9 + 7
        MAX = 150
        mobius = [0] * (MAX + 1)
        mobius[1] = 1
        for i in range(1, MAX + 1):
            for j in range(2 * i, MAX + 1, i):
                mobius[j] -= mobius[i]
        answer = 0
        for d in range(1, MAX + 1):
            if mobius[d] == 0:
                continue
            ways = 1  # ways to pick one multiple of d from every row
            for row in mat:
                multiples = sum(1 for x in row if x % d == 0)
                ways = ways * multiples % MOD
                if ways == 0:
                    break
            answer += mobius[d] * ways
        return answer % MOD
