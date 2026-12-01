# https://leetcode.com/problems/rotating-the-box/

from typing import List

class Solution:
    def rotateTheBox(self, box: List[List[str]]) -> List[List[str]]:
        m, n = len(box), len(box[0])
        for row in box:
            empty_slot = n - 1
            for j in range(n - 1, -1, -1):
                if row[j] == '*':
                    empty_slot = j - 1
                elif row[j] == '#':
                    row[j] = '.'
                    row[empty_slot] = '#'
                    empty_slot -= 1
        rotated = [['.'] * m for _ in range(n)]
        for i in range(m):
            for j in range(n):
                rotated[j][m - 1 - i] = box[i][j]
        return rotated
