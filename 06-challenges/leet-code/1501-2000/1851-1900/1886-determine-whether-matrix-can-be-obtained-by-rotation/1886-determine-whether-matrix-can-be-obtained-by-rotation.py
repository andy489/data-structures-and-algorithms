# https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/

from typing import List


class Solution:
    def findRotation(self, mat: List[List[int]], target: List[List[int]]) -> bool:
        for _ in range(4):
            if mat == target:
                return True
            # Rotate 90 degrees clockwise: transpose then reverse each row
            mat = [list(row) for row in zip(*mat[::-1])]
        return False
