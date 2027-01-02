# https://leetcode.com/problems/count-number-of-texts/

class Solution:
    def countTexts(self, pressedKeys: str) -> int:
        MOD = 10**9 + 7
        n = len(pressedKeys)
        dp = [0] * (n + 1)
        dp[0] = 1
        for i in range(1, n + 1):
            c = pressedKeys[i - 1]
            limit = 4 if c in "79" else 3
            for k in range(1, limit + 1):
                if i - k < 0 or pressedKeys[i - k] != c:
                    break
                dp[i] = (dp[i] + dp[i - k]) % MOD
        return dp[n]
