# https://leetcode.com/problems/maximize-cyclic-partition-score/

class Solution:
    def maximumScore(self, nums: list[int], k: int) -> int:
        n = len(nums)
        maxPos = max(range(n), key=lambda i: nums[i])
        # some optimal partition has a cut right before or right after a global maximum
        startAtMax = nums[maxPos:] + nums[:maxPos]
        startAfterMax = startAtMax[1:] + startAtMax[:1]
        return max(self._linearScore(startAtMax, k), self._linearScore(startAfterMax, k))

    # best sum of ranges over partitions of a into at most k subarrays
    def _linearScore(self, a: list[int], k: int) -> int:
        NEG = float("-inf")
        n = len(a)
        pieces = min(k, n)
        # for the j-th (current) piece: nothing picked yet, a "+" element picked, a "-" element picked, or both picked
        started = [NEG] * (pieces + 1)
        plus = [NEG] * (pieces + 1)
        minus = [NEG] * (pieces + 1)
        both = [NEG] * (pieces + 1)
        for i in range(n):
            x = a[i]
            for j in range(min(pieces, i + 1), 0, -1):
                # piece j may start at element i after piece j - 1 is complete (descending j keeps both[j - 1] old)
                if j == 1:
                    base = 0 if i == 0 else NEG
                else:
                    base = both[j - 1]
                started[j] = max(started[j], base)
                bothNew = max(both[j], plus[j] - x, minus[j] + x, started[j])
                plus[j] = max(plus[j], started[j] + x)
                minus[j] = max(minus[j], started[j] - x)
                both[j] = bothNew
        return int(max(0, max(both)))
