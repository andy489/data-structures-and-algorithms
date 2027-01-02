# https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/

class Solution:
    def maximumWhiteTiles(self, tiles: list[list[int]], carpetLen: int) -> int:
        tiles.sort()
        n = len(tiles)
        best = 0
        covered = 0
        j = 0
        for i in range(n):
            if j < i:
                j = i
                covered = 0
            end = tiles[i][0] + carpetLen - 1
            while j < n and tiles[j][1] <= end:
                covered += tiles[j][1] - tiles[j][0] + 1
                j += 1
            partial = max(0, end - tiles[j][0] + 1) if j < n else 0
            best = max(best, covered + partial)
            if j > i:
                covered -= tiles[i][1] - tiles[i][0] + 1
        return best
