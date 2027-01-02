# https://leetcode.com/problems/smallest-balanced-split-queries/

class Solution:
    def balancedSplits(self, s: str, queries: list[str]) -> list[int]:
        n = len(s)
        first = [-1] * 26
        last = [-1] * 26
        for i, ch in enumerate(s):
            x = ord(ch) - 97
            if first[x] == -1:
                first[x] = i
            last[x] = i

        ans = []
        for query in queries:
            lo = ord(query[0]) - 97
            hi = ord(query[1]) - 97
            events = []
            for x in range(lo, hi + 1):
                if first[x] != -1:
                    events.append(first[x])
                    events.append(last[x])
            m = len(events) // 2
            if m == 0:
                ans.append(0)
                continue
            events.sort()
            p = events[m - 1]
            if p > n - 2 or events[m] == p:
                ans.append(-1)
            else:
                ans.append(p)
        return ans
