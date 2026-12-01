# https://leetcode.com/problems/distinct-numbers-in-each-subarray/

from typing import List
from collections import defaultdict

class Solution:
    def distinctNumbers(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)
        ans = []
        freq = defaultdict(int)
        distinct = 0

        for i in range(k):
            if freq[nums[i]] == 0:
                distinct += 1
            freq[nums[i]] += 1
        ans.append(distinct)

        for i in range(k, n):
            if freq[nums[i]] == 0:
                distinct += 1
            freq[nums[i]] += 1

            freq[nums[i - k]] -= 1
            if freq[nums[i - k]] == 0:
                distinct -= 1

            ans.append(distinct)

        return ans
