# https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/

class Solution:
    def minOperations(self, nums: list[int]) -> int:
        n = len(nums)
        if n < 3:
            return -1

        V = max(nums) + n + 1
        INF = 10 ** 8

        # inc[i][v] = min cost for t[0..i] strictly increasing with t[i] = v
        inc = [[INF] * (V + 1) for _ in range(n)]
        for v in range(1, V + 1):
            inc[0][v] = abs(nums[0] - v)
        for i in range(1, n):
            best = INF  # min of inc[i - 1][u] for u < v
            for v in range(1, V + 1):
                inc[i][v] = best + abs(nums[i] - v)
                best = min(best, inc[i - 1][v])

        # dec[i][v] = min cost for t[i..n-1] strictly decreasing with t[i] = v
        dec = [[INF] * (V + 1) for _ in range(n)]
        for v in range(1, V + 1):
            dec[n - 1][v] = abs(nums[n - 1] - v)
        for i in range(n - 2, -1, -1):
            best = INF  # min of dec[i + 1][u] for u < v
            for v in range(1, V + 1):
                dec[i][v] = best + abs(nums[i] - v)
                best = min(best, dec[i + 1][v])

        ans = INF
        for p in range(1, n - 1):
            for v in range(1, V + 1):
                ans = min(ans, inc[p][v] + dec[p][v] - abs(nums[p] - v))
        return ans
