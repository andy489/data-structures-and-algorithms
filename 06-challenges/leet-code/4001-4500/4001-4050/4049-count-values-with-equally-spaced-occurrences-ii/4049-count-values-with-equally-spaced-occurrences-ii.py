# https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/

from collections import defaultdict


class Solution:
    def countSpecialIntegers(self, nums: list[int]) -> int:
        indices_by_value = defaultdict(list)
        for i, x in enumerate(nums):
            indices_by_value[x].append(i)
        count = 0
        for indices in indices_by_value.values():
            if len(indices) < 3:
                continue
            gap = indices[1] - indices[0]
            equally_spaced = True
            for j in range(2, len(indices)):
                if indices[j] - indices[j - 1] != gap:
                    equally_spaced = False
                    break
            if equally_spaced:
                count += 1
        return count
