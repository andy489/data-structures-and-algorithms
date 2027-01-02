# https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/

class Solution:
    def minInitialStrength(self, monsters: list[int], boosts: list[list[int]]) -> int:
        n = len(monsters)
        diff = [0] * (n + 1)
        for l, r, v in boosts:
            diff[l] += v
            diff[r + 1] -= v
        bonus = [0] * n
        running = 0
        for i in range(n):
            running += diff[i]
            bonus[i] = running
        required = 0  # minimum strength needed before the current monster to beat the whole suffix
        for i in range(n - 1, -1, -1):
            need = max(0, monsters[i] - bonus[i])
            if required > 0:
                required = max(need, required + monsters[i])
            else:
                required = need
        return required
