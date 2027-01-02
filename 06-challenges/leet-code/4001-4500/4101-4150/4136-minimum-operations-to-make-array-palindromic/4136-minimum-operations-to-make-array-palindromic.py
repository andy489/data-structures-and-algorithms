# https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/

class Solution:
    def minOperations(self, nums: list[int]) -> int:
        n = len(nums)
        parent = {}

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for v in nums:
            parent[v] = v
        ops = 0
        for i in range(n // 2):
            a = find(nums[i])
            b = find(nums[n - 1 - i])
            if a != b:
                parent[a] = b
                ops += 1
        return ops
