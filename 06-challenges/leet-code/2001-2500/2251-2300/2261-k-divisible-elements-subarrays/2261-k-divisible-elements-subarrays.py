# https://leetcode.com/problems/k-divisible-elements-subarrays/

# Solution: Trie of All Valid Subarrays — O(n^2) time, O(n^2) space
class Solution:
    def countDistinct(self, nums: list[int], k: int, p: int) -> int:
        n = len(nums)
        root = {}
        distinct = 0
        for i in range(n):
            cur = root
            divisible = 0
            for j in range(i, n):
                if nums[j] % p == 0:
                    divisible += 1
                if divisible > k:
                    break
                if nums[j] not in cur:
                    cur[nums[j]] = {}
                    distinct += 1
                cur = cur[nums[j]]
        return distinct
