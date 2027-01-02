# https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/

from math import isqrt


class Solution:
    def countStaircase(self, nums: list[int]) -> int:
        n = len(nums)
        size = max(nums) + 1

        # positions of every value, grouped together: positions of v are order[start[v]:start[v + 1]]
        start = [0] * (size + 1)
        for v in nums:
            start[v + 1] += 1
        for v in range(size):
            start[v + 1] += start[v]

        fill = start[:]
        order = [0] * n
        rank = [0] * n
        for p, v in enumerate(nums):
            rank[p] = fill[v]
            order[fill[v]] = p
            fill[v] += 1

        # next occurrence of the same value, n if none
        nxt = [n] * n
        for p in range(n):
            if rank[p] + 1 < start[nums[p] + 1]:
                nxt[p] = order[rank[p] + 1]

        seen_stamp = [0] * size
        stamp = 0
        res = n  # every single element is a staircase

        for i in range(n - 1):
            # nums[i] occurs once, nums[i + 1] occurs exactly twice inside [i, e]
            lo = nxt[i + 1]
            second = nxt[lo] if lo < n else n
            hi = min(nxt[i], second) - 1
            if lo > hi:
                continue

            # smallest k >= 2 with i + k(k+1)/2 - 1 >= lo
            need = lo - i + 1
            k = (isqrt(8 * need + 1) - 1) // 2
            if k * (k + 1) // 2 < need:
                k += 1
            e = i + k * (k + 1) // 2 - 1

            while e <= hi:
                stamp += 1
                distinct = 0
                ok = True
                for p in range(i, e + 1):
                    v = nums[p]
                    if seen_stamp[v] != stamp:
                        seen_stamp[v] = stamp
                        distinct += 1
                        # the distinct-th occurrence must be inside [i, e], the next one outside
                        q = rank[p] + distinct - 1
                        end = start[v + 1]
                        if q >= end or order[q] > e or (q + 1 < end and order[q + 1] <= e):
                            ok = False
                            break
                if ok:
                    res += 1
                k += 1
                e += k

        return res
