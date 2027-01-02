# https://leetcode.com/problems/nearest-available-drone/

class Solution:
    def nearestDrone(self, drones: list[list[int]], target: list[int]) -> int:
        best = -1
        best_dist = float('inf')
        for i, (x, y, reach) in enumerate(drones):
            dist = abs(x - target[0]) + abs(y - target[1])
            if dist <= reach and dist < best_dist:
                best = i
                best_dist = dist
        return best
