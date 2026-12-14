# https://leetcode.com/problems/count-subarrays-with-distant-sums/

from bisect import bisect_right
from itertools import accumulate


class Solution:
    def distantSubarrays(self, nums: list[int], goal: int, k: int) -> int:
        n = len(nums)
        total = n * (n + 1) // 2
        if k == 0:
            return total

        pre = [0] + list(accumulate(nums))
        sorted_pre = sorted(pre)
        size = len(sorted_pre)
        tree = [0] * (size + 1)

        def add(idx: int) -> None:
            while idx <= size:
                tree[idx] += 1
                idx += idx & -idx

        def query(idx: int) -> int:
            res = 0
            while idx > 0:
                res += tree[idx]
                idx -= idx & -idx
            return res

        # number of already inserted prefix sums <= value
        def count_le(value: int) -> int:
            return query(bisect_right(sorted_pre, value))

        close = 0
        add(bisect_right(sorted_pre, pre[0]))
        for j in range(1, n + 1):
            lo = pre[j] - (goal + k - 1)
            hi = pre[j] - (goal - k + 1)
            close += count_le(hi) - count_le(lo - 1)
            add(bisect_right(sorted_pre, pre[j]))

        return total - close
