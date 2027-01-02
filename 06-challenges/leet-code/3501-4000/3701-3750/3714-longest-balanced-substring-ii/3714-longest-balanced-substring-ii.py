# https://leetcode.com/problems/longest-balanced-substring-ii/

class Solution:
    def longestBalanced(self, s: str) -> int:
        n = len(s)
        best = 0

        # one distinct letter: the longest run of equal characters
        run = 0
        for i in range(n):
            if i > 0 and s[i] == s[i - 1]:
                run += 1
            else:
                run = 1
            best = max(best, run)

        # two distinct letters x, y: inside a segment that contains no third letter, cnt(x) == cnt(y)
        for x, y in ("ab", "bc", "ac"):
            diff = 0
            firstIndexByDiff = {0: -1}
            for i in range(n):
                ch = s[i]
                if ch == x:
                    diff += 1
                elif ch == y:
                    diff -= 1
                else:
                    diff = 0
                    firstIndexByDiff = {0: i}
                    continue
                if diff in firstIndexByDiff:
                    best = max(best, i - firstIndexByDiff[diff])
                else:
                    firstIndexByDiff[diff] = i

        # three distinct letters: cnt(a) == cnt(b) == cnt(c)
        a = b = c = 0
        firstIndexByKey = {(0, 0): -1}
        for i in range(n):
            if s[i] == 'a':
                a += 1
            elif s[i] == 'b':
                b += 1
            else:
                c += 1
            key = (a - b, b - c)
            if key in firstIndexByKey:
                best = max(best, i - firstIndexByKey[key])
            else:
                firstIndexByKey[key] = i
        return best
