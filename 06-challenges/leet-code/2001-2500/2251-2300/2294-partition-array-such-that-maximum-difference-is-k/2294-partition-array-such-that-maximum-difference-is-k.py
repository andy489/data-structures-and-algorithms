# https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/

# Solution: Sort + Greedy — O(n log n) time, O(1) extra space
class Solution:
    def partitionArray(self, nums: list[int], k: int) -> int:
        nums.sort()
        count = 1
        start = nums[0]
        for x in nums:
            if x - start > k:
                count += 1
                start = x
        return count
