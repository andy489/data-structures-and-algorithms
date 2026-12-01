# https://leetcode.com/problems/jump-game-vii/

class Solution:
    def canReach(self, s: str, minJump: int, maxJump: int) -> bool:
        n = len(s)
        reachable = [False] * n
        reachable[0] = True
        prefix = [0] * (n + 1)
        prefix[1] = 1

        for j in range(1, n):
            if s[j] == '0':
                lo = j - maxJump
                hi = j - minJump
                if hi >= 0:
                    range_sum = prefix[min(hi, n - 1) + 1] - prefix[max(lo, 0)]
                    if range_sum > 0:
                        reachable[j] = True
            prefix[j + 1] = prefix[j] + (1 if reachable[j] else 0)

        return reachable[n - 1]
