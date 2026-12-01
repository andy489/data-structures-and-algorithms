# https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/

from typing import List

class Solution:
    def findRLEArray(self, encoded1: List[List[int]], encoded2: List[List[int]]) -> List[List[int]]:
        result = []
        i = j = 0
        rem1 = rem2 = 0

        while i < len(encoded1) and j < len(encoded2):
            if rem1 == 0:
                rem1 = encoded1[i][1]
            if rem2 == 0:
                rem2 = encoded2[j][1]

            prod = encoded1[i][0] * encoded2[j][0]
            take = min(rem1, rem2)

            if result and result[-1][0] == prod:
                result[-1][1] += take
            else:
                result.append([prod, take])

            rem1 -= take
            rem2 -= take
            if rem1 == 0:
                i += 1
            if rem2 == 0:
                j += 1

        return result
