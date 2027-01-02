# https://leetcode.com/problems/maximum-valid-split-positions-ii/

from math import gcd


class Solution:
    def maxValidSplits(self, nums: list[int]) -> int:
        n = len(nums)
        prefix = [0] * (n + 1)
        suffix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = gcd(prefix[i], nums[i])
        for i in range(n - 1, -1, -1):
            suffix[i] = gcd(suffix[i + 1], nums[i])

        # no removal
        best = 0
        for s in range(1, n):
            if prefix[s] == suffix[s]:
                best += 1

        # removed element on the right side of the gap / on the left side (mirrored)
        leftCounts = self.countLeft(nums, False)
        rightCounts = self.countLeft(nums[::-1], True)
        for k in range(n):
            best = max(best, leftCounts[k] + rightCounts[n - 1 - k])
        return best

    # counts[k] = number of valid gaps s in [1, k] (or [1, k - 1]) after removing a[k]
    def countLeft(self, a: list[int], skipAdjacent: bool) -> list[int]:
        n = len(a)
        prefix = [0] * (n + 1)
        suffix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = gcd(prefix[i], a[i])
        for i in range(n - 1, -1, -1):
            suffix[i] = gcd(suffix[i + 1], a[i])

        firstPrefixIdx = {}
        lastPrefixIdx = {}
        for s in range(1, n + 1):
            if prefix[s] not in firstPrefixIdx:
                firstPrefixIdx[prefix[s]] = s
            lastPrefixIdx[prefix[s]] = s

        counts = [0] * n
        groups = []  # [g, lo, hi]: gcd(a[s..k-1]) == g for every s in [lo, hi]
        for k in range(n):
            if k > 0:
                x = a[k - 1]
                groups.append([x, k - 1, k - 1])
                merged = []
                for g, lo, hi in groups:
                    g = gcd(g, x)
                    if merged and merged[-1][0] == g:
                        merged[-1][2] = hi
                    else:
                        merged.append([g, lo, hi])
                groups = merged

            top = k - 1 if (skipAdjacent or k == n - 1) else k
            rightOfGap = suffix[k + 1]
            total = 0
            for g, lo, hi in groups:
                l = max(lo, 1)
                r = min(hi, top)
                if l > r:
                    continue
                need = gcd(g, rightOfGap)
                if need in firstPrefixIdx:
                    a1 = max(l, firstPrefixIdx[need])
                    b1 = min(r, lastPrefixIdx[need])
                    if a1 <= b1:
                        total += b1 - a1 + 1
            if top == k and k >= 1 and prefix[k] == rightOfGap:
                total += 1
            counts[k] = total
        return counts
