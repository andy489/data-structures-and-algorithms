# https://leetcode.com/problems/valid-k-unique-subarrays-i/

import random

class Solution:
    def validSubarrays(self, nums: list[int], k: int, queries: list[list[int]]) -> list[bool]:
        n = len(nums)

        # random 64-bit hash per value; the xor prefix hash equals at both ends iff every value occurs an even number of times
        hashByVal = {}
        for x in nums:
            if x not in hashByVal:
                hashByVal[x] = random.getrandbits(64)
        parityHash = [0] * (n + 1)
        for i in range(n):
            parityHash[i + 1] = parityHash[i] ^ hashByVal[nums[i]]

        # group queries by right end
        queriesByRight = [[] for _ in range(n)]
        for qi, (l, r) in enumerate(queries):
            queriesByRight[r].append(qi)

        # Fenwick tree holding a 1 at the last occurrence of every value seen so far
        tree = [0] * (n + 1)

        def add(pos: int, delta: int) -> None:
            pos += 1
            while pos <= n:
                tree[pos] += delta
                pos += pos & -pos

        def prefix(pos: int) -> int:  # sum over indices [0, pos)
            total = 0
            while pos > 0:
                total += tree[pos]
                pos -= pos & -pos
            return total

        lastIndex = {}
        ans = [False] * len(queries)
        for r in range(n):
            x = nums[r]
            if x in lastIndex:
                add(lastIndex[x], -1)
            add(r, 1)
            lastIndex[x] = r
            for qi in queriesByRight[r]:
                l = queries[qi][0]
                if parityHash[r + 1] == parityHash[l] and prefix(r + 1) - prefix(l) == k:
                    ans[qi] = True
        return ans
