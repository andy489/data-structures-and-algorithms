# https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/

from collections import defaultdict


class Solution:
    def countSpecialIntegers(self, nums: list[int]) -> int:
        indices_by_value = defaultdict(list)
        for i, x in enumerate(nums):
            indices_by_value[x].append(i)
        count = 0
        for indices in indices_by_value.values():
            if len(indices) == 3 and indices[1] - indices[0] == indices[2] - indices[1]:
                count += 1
        return count
