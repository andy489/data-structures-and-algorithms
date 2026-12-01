# https://leetcode.com/problems/merge-triplets-to-form-target-triplet/

from typing import List


class Solution:
    def mergeTriplets(self, triplets: List[List[int]], target: List[int]) -> bool:
        a, b, c = 0, 0, 0

        for t in triplets:
            if t[0] <= target[0] and t[1] <= target[1] and t[2] <= target[2]:
                a = max(a, t[0])
                b = max(b, t[1])
                c = max(c, t[2])

        return a == target[0] and b == target[1] and c == target[2]
