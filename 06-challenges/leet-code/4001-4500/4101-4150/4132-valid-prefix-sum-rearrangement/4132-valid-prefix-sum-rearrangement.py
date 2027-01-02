# https://leetcode.com/problems/valid-prefix-sum-rearrangement/

class Solution:
    def rearrangeArray(self, nums: list[int], k: int) -> list[int]:
        n = len(nums)
        if sum(nums) == k:
            return []
        nums.sort()
        prefix = 0
        i = -1  # index where the prefix sum equals k
        for idx in range(n):
            prefix += nums[idx]
            if prefix == k:
                i = idx
                break
        if i == -1:
            return nums
        # here total > k, so i < n - 1
        if nums[n - 1] != nums[i]:
            nums[i], nums[n - 1] = nums[n - 1], nums[i]
            return nums
        # nums[i..n-1] are all the maximum value: pull it in front of the last smaller element
        p = i - 1
        while p >= 0 and nums[p] == nums[i]:
            p -= 1
        if p < 0:
            return []
        nums[p], nums[n - 1] = nums[n - 1], nums[p]
        return nums
