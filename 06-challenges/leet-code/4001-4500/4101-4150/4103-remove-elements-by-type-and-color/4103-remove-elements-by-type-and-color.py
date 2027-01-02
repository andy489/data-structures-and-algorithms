# https://leetcode.com/problems/remove-elements-by-type-and-color/

class Solution:
    def canRemoveAll(self, types: list[int], colors: list[int], groupSize: list[int]) -> bool:
        runs = []  # each run is [type, color, count]
        for t, c in zip(types, colors):
            if runs and runs[-1][0] == t and runs[-1][1] == c:
                runs[-1][2] += 1
            else:
                runs.append([t, c, 1])
            if runs[-1][2] == groupSize[t]:
                runs.pop()  # the run is removable: remove it, neighbours become adjacent
        return not runs
