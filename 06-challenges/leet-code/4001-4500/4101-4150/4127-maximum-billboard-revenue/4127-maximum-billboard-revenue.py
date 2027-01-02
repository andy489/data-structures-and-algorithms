# https://leetcode.com/problems/maximum-billboard-revenue/

from bisect import bisect_left, bisect_right


class Solution:
    def maxRevenue(self, positions: list[int], revenue: list[int], gap: int, boost: int) -> int:
        n = len(positions)
        pre = [0] * (n + 1)  # pre[i]: best normal revenue using cities 0..i-1
        for i in range(n):
            j = bisect_right(positions, positions[i] - gap)  # cities with pos <= p - gap
            pre[i + 1] = max(pre[i], revenue[i] + pre[j])
        suf = [0] * (n + 1)  # suf[i]: best normal revenue using cities i..n-1
        for i in range(n - 1, -1, -1):
            k = bisect_left(positions, positions[i] + gap)  # first city with pos >= p + gap
            suf[i] = max(suf[i + 1], revenue[i] + suf[k])
        ans = pre[n]
        for i in range(n):
            left = bisect_right(positions, positions[i] - 2 * gap)
            right = bisect_left(positions, positions[i] + 2 * gap)
            ans = max(ans, boost * revenue[i] + pre[left] + suf[right])
        return ans
