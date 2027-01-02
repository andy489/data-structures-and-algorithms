# https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/

class Solution:
    def maxEarnings(self, meetings: list[list[int]]) -> int:
        n = len(meetings)
        byStart = sorted(range(n), key=lambda i: meetings[i][0])
        byEnd = sorted(range(n), key=lambda i: meetings[i][1])

        earningsEndingAt = [0] * n
        bestPrev = None  # max of (earnings of a finished chain - its end time)
        p = 0
        best = 0
        for i in byStart:
            start, end, revenue = meetings[i]
            while p < n and meetings[byEnd[p]][1] <= start:
                j = byEnd[p]
                candidate = earningsEndingAt[j] - meetings[j][1]
                if bestPrev is None or candidate > bestPrev:
                    bestPrev = candidate
                p += 1

            total = revenue
            if bestPrev is not None and bestPrev + start > 0:
                total += bestPrev + start
            earningsEndingAt[i] = total
            best = max(best, total)

        return best
