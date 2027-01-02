# https://leetcode.com/problems/elevator-requests-ii/

class Solution:
    def elevatorRequests(self, n: int, start: int, requests: list[int]) -> int:
        m = len(requests)
        pos = sorted(set(requests) | {start})
        extra = 0 if start in requests else 1
        points = len(pos)
        s = pos.index(start)  # index of start among the sorted points

        INF = float('inf')
        at_left = [INF] * points
        at_right = [INF] * points
        at_left[s] = 0
        at_right[s] = 0
        for length in range(1, points):
            next_left = [INF] * points
            next_right = [INF] * points
            rem = m - (length - extra)  # unfulfilled requests while covering [l, r]
            for l in range(points - length + 1):
                r = l + length - 1
                a = at_left[l]
                b = at_right[l]
                if l > 0:
                    next_left[l - 1] = min(next_left[l - 1],
                                           a + (pos[l] - pos[l - 1]) * rem,
                                           b + (pos[r] - pos[l - 1]) * rem)
                if r < points - 1:
                    next_right[l] = min(next_right[l],
                                        b + (pos[r + 1] - pos[r]) * rem,
                                        a + (pos[r + 1] - pos[l]) * rem)
            at_left, at_right = next_left, next_right
        return min(at_left[0], at_right[0])
