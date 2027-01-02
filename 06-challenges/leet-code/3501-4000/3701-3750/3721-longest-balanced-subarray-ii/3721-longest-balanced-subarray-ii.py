# https://leetcode.com/problems/longest-balanced-subarray-ii/

class Solution:
    def longestBalanced(self, nums: list[int]) -> int:
        n = len(nums)
        size = 1
        while size < n:
            size *= 2
        # leaf l holds (distinct evens - distinct odds) of nums[l..r]; nodes keep min/max of their range
        minVal = [0] * (2 * size)
        maxVal = [0] * (2 * size)
        lazy = [0] * (2 * size)

        def apply(node: int, delta: int) -> None:
            minVal[node] += delta
            maxVal[node] += delta
            lazy[node] += delta

        def push(node: int) -> None:
            if lazy[node] != 0:
                apply(2 * node, lazy[node])
                apply(2 * node + 1, lazy[node])
                lazy[node] = 0

        def add(node: int, lo: int, hi: int, ql: int, qr: int, delta: int) -> None:
            if ql <= lo and hi <= qr:
                apply(node, delta)
                return
            push(node)
            mid = (lo + hi) // 2
            if ql <= mid:
                add(2 * node, lo, mid, ql, qr, delta)
            if qr > mid:
                add(2 * node + 1, mid + 1, hi, ql, qr, delta)
            minVal[node] = min(minVal[2 * node], minVal[2 * node + 1])
            maxVal[node] = max(maxVal[2 * node], maxVal[2 * node + 1])

        def leftmostZero() -> int:
            node, lo, hi = 1, 0, size - 1
            if minVal[1] > 0 or maxVal[1] < 0:
                return -1
            while lo < hi:
                push(node)
                mid = (lo + hi) // 2
                # adjacent values differ by at most 1, so min <= 0 <= max means a zero exists
                if minVal[2 * node] <= 0 <= maxVal[2 * node]:
                    node, hi = 2 * node, mid
                else:
                    node, lo = 2 * node + 1, mid + 1
            return lo

        lastIndexByValue = [-1] * (max(nums) + 1)
        best = 0
        for r in range(n):
            v = nums[r]
            add(1, 0, size - 1, lastIndexByValue[v] + 1, r, 1 if v % 2 == 0 else -1)
            lastIndexByValue[v] = r
            l = leftmostZero()
            if l != -1 and l <= r:
                best = max(best, r - l + 1)
        return best
