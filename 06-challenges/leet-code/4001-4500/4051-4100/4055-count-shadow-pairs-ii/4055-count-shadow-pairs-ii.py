# https://leetcode.com/problems/count-shadow-pairs-ii/

from bisect import bisect_left


class Solution:
    def shadowPairs(self, nums: list[int]) -> int:
        n = len(nums)
        distinct = sorted(set(nums))
        rank = [bisect_left(distinct, x) for x in nums]
        m = len(distinct)
        inf = m
        tree = [0] * (m + 2)

        def add(idx: int, delta: int) -> None:
            idx += 1
            while idx <= m + 1:
                tree[idx] += delta
                idx += idx & -idx

        # number of added ranks strictly smaller than bound
        def count_below(bound: int) -> int:
            res = 0
            while bound > 0:
                res += tree[bound]
                bound -= bound & -bound
            return res

        succ = [0] * n
        pred = [0] * n
        nxt = [-1] * n
        prv = [-1] * n

        def solve(lo: int, hi: int) -> int:
            if lo >= hi:
                return 0
            mid = (lo + hi) // 2
            result = solve(lo, mid) + solve(mid + 1, hi)

            # left half: succ[i] = smallest rank > rank[i] among (i, mid]
            order = sorted(range(lo, mid + 1), key=lambda t: (rank[t], -t))
            for t in range(len(order)):
                nxt[order[t]] = order[t + 1] if t + 1 < len(order) else -1
                prv[order[t]] = order[t - 1] if t > 0 else -1
            for i in range(lo, mid + 1):
                succ[i] = rank[nxt[i]] if nxt[i] != -1 else inf
                if prv[i] != -1:
                    nxt[prv[i]] = nxt[i]
                if nxt[i] != -1:
                    prv[nxt[i]] = prv[i]
            left_ranks = [rank[t] for t in order]

            # right half: pred[j] = largest rank < rank[j] among [mid + 1, j)
            rorder = sorted(range(mid + 1, hi + 1), key=lambda t: (rank[t], -t))
            for t in range(len(rorder)):
                nxt[rorder[t]] = rorder[t + 1] if t + 1 < len(rorder) else -1
                prv[rorder[t]] = rorder[t - 1] if t > 0 else -1
            for j in range(hi, mid, -1):
                pred[j] = rank[prv[j]] if prv[j] != -1 else -1
                if prv[j] != -1:
                    nxt[prv[j]] = nxt[j]
                if nxt[j] != -1:
                    prv[nxt[j]] = prv[j]

            # pairs with pred[j] <= rank[i] < rank[j] <= succ[i]
            # = #(pred[j] <= rank[i] < rank[j]) - #(rank[i] >= pred[j] and succ[i] < rank[j])
            for j in range(mid + 1, hi + 1):
                result += bisect_left(left_ranks, rank[j]) - bisect_left(left_ranks, pred[j])

            by_succ = sorted(range(lo, mid + 1), key=lambda t: succ[t])
            by_rank = sorted(range(mid + 1, hi + 1), key=lambda t: rank[t])
            ptr = 0
            added = 0
            for j in by_rank:
                while ptr < len(by_succ) and succ[by_succ[ptr]] < rank[j]:
                    add(rank[by_succ[ptr]], 1)
                    added += 1
                    ptr += 1
                below = count_below(pred[j]) if pred[j] > 0 else 0
                result -= added - below
            for t in range(ptr):
                add(rank[by_succ[t]], -1)

            return result

        return solve(0, n - 1)
