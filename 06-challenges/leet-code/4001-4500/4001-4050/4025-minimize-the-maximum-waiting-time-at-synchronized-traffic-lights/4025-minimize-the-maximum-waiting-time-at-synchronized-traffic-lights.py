# https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/

class Solution:
    def minPenalty(self, period: int, lights: list[int], arrivalTime: list[int]) -> int:
        best = max(lights)
        penalty = 0
        for arrival in arrivalTime:
            r = arrival % period
            if r >= best:
                penalty = max(penalty, period - r)
        return penalty
