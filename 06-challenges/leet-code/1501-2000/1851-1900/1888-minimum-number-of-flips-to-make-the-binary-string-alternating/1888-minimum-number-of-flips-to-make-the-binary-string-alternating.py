# https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/

class Solution:
    def minFlips(self, s: str) -> int:
        n = len(s)
        doubled = s + s

        # cost0[i] = 1 if doubled[i] does not match target "010101..."
        # cost1[i] = 1 if doubled[i] does not match target "101010..."
        cost0 = [0] * (2 * n)
        cost1 = [0] * (2 * n)
        for i, c in enumerate(doubled):
            cost0[i] = 0 if c == str(i % 2) else 1
            cost1[i] = 0 if c == str((i + 1) % 2) else 1

        # sliding window of size n
        window0 = sum(cost0[:n])
        window1 = sum(cost1[:n])
        result = min(window0, window1)

        for i in range(n, 2 * n):
            window0 += cost0[i] - cost0[i - n]
            window1 += cost1[i] - cost1[i - n]
            result = min(result, window0, window1)

        return result
