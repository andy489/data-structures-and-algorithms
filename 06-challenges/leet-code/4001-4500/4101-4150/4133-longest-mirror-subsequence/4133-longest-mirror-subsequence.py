# https://leetcode.com/problems/longest-mirror-subsequence/

class Solution:
    def longestMirrorSubsequence(self, nums: list[int]) -> int:
        n = len(nums)
        half = n // 2
        off = 40 * half  # |sum| never exceeds 2 * 20 * half
        w = 2 * off + 1
        # A: first half in progress (length = c), B: middle taken (length = c + 1),
        # C: second half in progress (c elements left to match, value = final length)
        a = [[-1] * w for _ in range(half + 1)]
        b = [[-1] * w for _ in range(half + 1)]
        cc = [[-1] * w for _ in range(half + 1)]
        a[0][off] = 0
        for x in nums:
            na = [row[:] for row in a]
            nb = [row[:] for row in b]
            nc = [row[:] for row in cc]
            for c in range(half + 1):
                for s in range(w):
                    if a[c][s] >= 0:
                        if c < half:
                            na[c + 1][s + x] = max(na[c + 1][s + x], c + 1)
                        nb[c][s] = max(nb[c][s], c + 1)
                        if c > 0:
                            nc[c - 1][s - x] = max(nc[c - 1][s - x], 2 * c)
                    if b[c][s] >= 0 and c > 0:
                        nc[c - 1][s - x] = max(nc[c - 1][s - x], 2 * c + 1)
                    if cc[c][s] >= 0 and c > 0:
                        nc[c - 1][s - x] = max(nc[c - 1][s - x], cc[c][s])
            a, b, cc = na, nb, nc
        return max(1, b[0][off], cc[0][off])
