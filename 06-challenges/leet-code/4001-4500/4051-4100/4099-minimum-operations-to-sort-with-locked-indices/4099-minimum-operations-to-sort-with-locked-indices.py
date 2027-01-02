# https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/


class Solution:
    def minOperations(self, nums: list[int], locked: list[int], k: int) -> int:
        n = len(nums)

        unlocks = 0
        prefix_max = 0
        for i in range(n):
            # a locked index may stay locked only if it is a fixed point that splits the array
            if locked[i] == 1 and not (nums[i] == i + 1 and prefix_max == i):
                unlocks += 1
            prefix_max = max(prefix_max, nums[i])
        if unlocks > k:
            return -1

        tree = [0] * (n + 1)
        inversions = 0
        for i in range(n):
            seen_not_greater = 0
            x = nums[i]
            while x > 0:
                seen_not_greater += tree[x]
                x -= x & -x
            inversions += i - seen_not_greater
            x = nums[i]
            while x <= n:
                tree[x] += 1
                x += x & -x

        return unlocks + inversions
