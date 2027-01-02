# https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/


class Solution:
    def minSelection(self, availableIntervals: list[list[int]], targetIntervals: list[list[int]]) -> int:
        max_coord = 100000

        # reach[x] = farthest right end among available intervals with start <= x
        reach = [0] * (max_coord + 2)
        for s, e in availableIntervals:
            reach[s] = max(reach[s], e)
        for x in range(1, max_coord + 2):
            reach[x] = max(reach[x], reach[x - 1])

        # merge targets into disjoint closed components (touching at a point merges)
        components = []
        for s, e in sorted(targetIntervals):
            if components and s <= components[-1][1]:
                components[-1][1] = max(components[-1][1], e)
            else:
                components.append([s, e])

        count = 0
        covered = 0  # every required point <= covered is already covered
        for a, b in components:
            if b <= covered:
                continue
            while covered < b:
                if covered >= a:
                    # points just right of covered must be covered: need an end strictly beyond it
                    nxt = reach[covered]
                    if nxt <= covered:
                        return -1
                else:
                    # the point a itself must be covered: need an interval with start <= a <= end
                    nxt = reach[a]
                    if nxt < a:
                        return -1
                covered = nxt
                count += 1
        return count
