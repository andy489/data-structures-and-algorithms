# https://leetcode.com/problems/weighted-range-sum-queries/

class Solution:
    def rangeWeightedSum(self, nums: list[int], queries: list[list[int]]) -> list[int]:
        n = len(nums)
        sum_tree = [0] * (n + 1)  # sum of nums[i]
        weighted_tree = [0] * (n + 1)  # sum of i * nums[i]

        def add(tree: list[int], i: int, delta: int) -> None:
            i += 1
            while i <= n:
                tree[i] += delta
                i += i & -i

        def prefix(tree: list[int], i: int) -> int:  # sum of positions 0..i
            i += 1
            total = 0
            while i > 0:
                total += tree[i]
                i -= i & -i
            return total

        cur = nums[:]
        for i in range(n):
            add(sum_tree, i, cur[i])
            add(weighted_tree, i, i * cur[i])

        ans = []
        for t, a, b in queries:
            if t == 1:
                delta = b - cur[a]
                cur[a] = b
                add(sum_tree, a, delta)
                add(weighted_tree, a, delta * a)
            else:
                s = prefix(sum_tree, b) - prefix(sum_tree, a - 1)
                w = prefix(weighted_tree, b) - prefix(weighted_tree, a - 1)
                ans.append(w - (a - 1) * s)
        return ans
