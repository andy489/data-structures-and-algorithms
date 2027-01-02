# https://leetcode.com/problems/minimum-rotations-to-dial-a-number-ii/

class Solution:
    def minRotations(self, n: int, s: str) -> int:
        digits = [int(ch) for ch in s]

        def dist(a: int, b: int) -> int:
            diff = abs(a - b)
            return min(diff, 10 - diff)

        # pre[k] = cost of dialing the first k digits
        pre = [0] * (n + 1)
        for i in range(n):
            prev = 0 if i == 0 else digits[i - 1]
            pre[i + 1] = pre[i] + dist(prev, digits[i])

        best = pre[n]
        for k in range(n):
            prev = 0 if k == 0 else digits[k - 1]
            suffix_inner = pre[n] - pre[k + 1]
            best = min(best, pre[k] + dist(prev, digits[n - 1]) + suffix_inner)

        return best
